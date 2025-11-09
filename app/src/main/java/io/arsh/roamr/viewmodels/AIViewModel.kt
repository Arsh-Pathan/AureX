package io.arsh.roamr.viewmodels

import android.util.Log
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.runanywhere.sdk.models.ModelInfo
import com.runanywhere.sdk.public.RunAnywhere
import com.runanywhere.sdk.public.extensions.listAvailableModels
import io.arsh.roamr.models.Message
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

data class Message(
    val text: String,
    val isUser: Boolean,
    val timestamp: Long = System.currentTimeMillis()
)

sealed class AIState {
    object Idle : AIState()
    object InitializingModel : AIState()
    data class Downloading(val progress: Float, val modelName: String = "") : AIState()
    object LoadingModel : AIState()
    object Ready : AIState()
    object Generating : AIState()
    data class Error(val message: String) : AIState()
}

class AIViewModel : ViewModel() {
    
    private val _messages = MutableStateFlow<List<Message>>(emptyList())
    val messages: StateFlow<List<Message>> = _messages.asStateFlow()
    
    private val _aiState = MutableStateFlow<AIState>(AIState.Idle)
    val aiState: StateFlow<AIState> = _aiState.asStateFlow()
    
    private val _availableModels = MutableStateFlow<List<ModelInfo>>(emptyList())
    val availableModels: StateFlow<List<ModelInfo>> = _availableModels.asStateFlow()
    
    private val _currentModelId = MutableStateFlow<String?>(null)
    val currentModelId: StateFlow<String?> = _currentModelId.asStateFlow()

    private val _statusMessage = MutableStateFlow<String>("")
    val statusMessage: StateFlow<String> = _statusMessage.asStateFlow()

    private var generationJob: Job? = null
    private var isModelLoaded = false
    
    init {
        initializeAI()
    }
    
    private fun initializeAI() {
        viewModelScope.launch {
            try {
                Log.i(TAG, "Starting AI initialization...")
                _aiState.value = AIState.InitializingModel
                _statusMessage.value = "Initializing AI system..."

                delay(500) // Wait for SDK to fully initialize
                
                // Load available models
                Log.i(TAG, "Loading available models...")
                val models = listAvailableModels()
                _availableModels.value = models
                Log.i(TAG, "Found ${models.size} models")
                
                // Try to load a downloaded model or download one
                val downloadedModel = models.firstOrNull { it.isDownloaded }
                if (downloadedModel != null) {
                    Log.i(TAG, "Found downloaded model: ${downloadedModel.name}")
                    _statusMessage.value = "Loading existing model..."
                    loadModel(downloadedModel.id)
                } else {
                    // Auto-download the first available model
                    val firstModel = models.firstOrNull()
                    if (firstModel != null) {
                        Log.i(TAG, "No downloaded models found. Starting download of: ${firstModel.name}")
                        _statusMessage.value = "Preparing to download AI model..."
                        downloadAndLoadModel(firstModel.id, firstModel.name)
                    } else {
                        Log.e(TAG, "No models available in registry")
                        _aiState.value = AIState.Error("No models available")
                        _statusMessage.value = "Error: No models available"
                    }
                }
            } catch (e: Exception) {
                Log.e(TAG, "Initialization error: ${e.message}", e)
                _aiState.value = AIState.Error("Failed to initialize AI: ${e.message}")
                _statusMessage.value = "Initialization failed"
            }
        }
    }

    private suspend fun downloadAndLoadModel(modelId: String, modelName: String) {
        try {
            Log.i(TAG, "Starting download of model: $modelName (ID: $modelId)")
            _aiState.value = AIState.Downloading(0f, modelName)
            _statusMessage.value = "Downloading $modelName..."
            
            RunAnywhere.downloadModel(modelId).collect { progress ->
                val percentage = (progress * 100).toInt()
                Log.d(TAG, "Download progress: $percentage%")
                _aiState.value = AIState.Downloading(progress, modelName)
                _statusMessage.value = "Downloading $modelName: $percentage%"
            }

            Log.i(TAG, "Download completed for: $modelName")
            _statusMessage.value = "Download complete. Loading model..."
            loadModel(modelId)
        } catch (e: Exception) {
            Log.e(TAG, "Download error: ${e.message}", e)
            _aiState.value = AIState.Error("Failed to download model: ${e.message}")
            _statusMessage.value = "Download failed"
        }
    }
    
    private suspend fun loadModel(modelId: String) {
        try {
            Log.i(TAG, "Loading model into memory: $modelId")
            _aiState.value = AIState.LoadingModel
            _statusMessage.value = "Loading AI model into memory..."
            
            val success = RunAnywhere.loadModel(modelId)
            if (success) {
                _currentModelId.value = modelId
                isModelLoaded = true
                _aiState.value = AIState.Ready
                _statusMessage.value = "AI Ready - Fully Offline!"
                Log.i(TAG, "✓ Model loaded successfully: $modelId")
            } else {
                Log.e(TAG, "Failed to load model: $modelId")
                _aiState.value = AIState.Error("Failed to load model")
                _statusMessage.value = "Failed to load model"
            }
        } catch (e: Exception) {
            Log.e(TAG, "Load error: ${e.message}", e)
            _aiState.value = AIState.Error("Failed to load model: ${e.message}")
            _statusMessage.value = "Load failed"
        }
    }
    
    fun sendMessage(text: String) {
        if (text.isBlank()) return

        Log.d(TAG, "User message: ${text.take(50)}...")

        // Add user message
        _messages.value = _messages.value + Message(text, isUser = true)
        
        // Check if model is ready
        if (!isModelLoaded) {
            Log.w(TAG, "Message sent but model not ready")
            _messages.value = _messages.value + Message(
                "AI is still initializing. Please wait...",
                isUser = false
            )
            return
        }
        
        generationJob = viewModelScope.launch {
            try {
                Log.i(TAG, "Starting AI generation...")
                _aiState.value = AIState.Generating
                _statusMessage.value = "Thinking..."
                
                var assistantResponse = ""
                var tokenCount = 0
                RunAnywhere.generateStream(text).collect { token ->
                    assistantResponse += token
                    tokenCount++

                    if (tokenCount % 10 == 0) {
                        Log.d(TAG, "Generated $tokenCount tokens...")
                    }

                    // Update or create assistant message
                    val currentMessages = _messages.value.toMutableList()
                    if (currentMessages.lastOrNull()?.isUser == false) {
                        // Update existing assistant message
                        currentMessages[currentMessages.lastIndex] = 
                            Message(assistantResponse, isUser = false)
                    } else {
                        // Create new assistant message
                        currentMessages.add(Message(assistantResponse, isUser = false))
                    }
                    _messages.value = currentMessages
                }

                Log.i(TAG, "Generation complete. Total tokens: $tokenCount")
                _aiState.value = AIState.Ready
                _statusMessage.value = "AI Ready"
            } catch (e: Exception) {
                Log.e(TAG, "Generation error: ${e.message}", e)
                _messages.value += Message(
                                    "Sorry, I encountered an error: ${e.message}",
                                    isUser = false
                                )
                _aiState.value = AIState.Ready
                _statusMessage.value = "Error occurred"
            }
        }
    }
    
    fun generateResponse(prompt: String, onComplete: (String) -> Unit) {
        if (!isModelLoaded) {
            Log.w(TAG, "Generate response called but model not ready")
            onComplete("AI is still initializing. Please wait...")
            return
        }
        
        viewModelScope.launch {
            try {
                Log.i(TAG, "Generating response for prompt: ${prompt.take(50)}...")
                var response = ""
                RunAnywhere.generateStream(prompt).collect { token ->
                    response += token
                }
                Log.i(TAG, "Response generation complete")
                onComplete(response)
            } catch (e: Exception) {
                Log.e(TAG, "Generation error: ${e.message}", e)
                onComplete("Error: ${e.message}")
            }
        }
    }
    
    fun cancelGeneration() {
        Log.i(TAG, "Cancelling generation...")
        generationJob?.cancel()
        generationJob = null
        if (isModelLoaded) {
            _aiState.value = AIState.Ready
            _statusMessage.value = "AI Ready"
        }
    }
    
    fun clearMessages() {
        Log.i(TAG, "Clearing chat history")
        _messages.value = emptyList()
    }
    
    fun retryInitialization() {
        Log.i(TAG, "Retrying initialization...")
        initializeAI()
    }
    
    override fun onCleared() {
        super.onCleared()
        Log.i(TAG, "ViewModel cleared")
        cancelGeneration()
    }

    companion object {
        private const val TAG = "AIViewModel"
    }
}
