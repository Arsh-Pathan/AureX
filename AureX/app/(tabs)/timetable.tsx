import React, { useState, useEffect } from "react";
import { ScrollView, StyleSheet, Text, View, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from '@expo/vector-icons';
import { useTheme, Theme } from '../../theme/ThemeContext';

// Mock Data
interface TimetableItem {
    time: string;
    subject: string;
    location: string;
    isCurrent: boolean;
}

const RAW_TIMETABLE: Omit<TimetableItem, 'isCurrent'>[] = [
    { time: '09:00', subject: 'Physics', location: 'Room 301' },
    { time: '10:00', subject: 'Mathematics-I', location: 'Room 205' },
    { time: '11:00', subject: 'BEE Lab', location: 'Lab 02' },
    { time: '12:00', subject: 'Lunch Break', location: 'Cafeteria' },
    { time: '13:00', subject: 'FPL-II', location: 'Room 108' },
    { time: '14:00', subject: 'Engineering Mechanics', location: 'Main Hall' },
];

const timeToMinutes = (time: string): number => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
};

const TimetableScreen: React.FC = () => {
    const { theme } = useTheme();
    const [liveTimetable, setLiveTimetable] = useState<TimetableItem[]>(
        RAW_TIMETABLE.map(item => ({ ...item, isCurrent: false }))
    );

    useEffect(() => {
        const updateLiveSchedule = () => {
            const now = new Date();
            const currentMinutes = now.getHours() * 60 + now.getMinutes();

            const updatedTimetable: TimetableItem[] = RAW_TIMETABLE.map(item => {
                const classStartMinutes = timeToMinutes(item.time);
                // Assuming each class is 60 minutes, except lunch
                const duration = item.subject === 'Lunch Break' ? 60 : 60;
                const classEndMinutes = classStartMinutes + duration;

                const isCurrent = currentMinutes >= classStartMinutes && currentMinutes < classEndMinutes;
                return {
                    ...item,
                    isCurrent: isCurrent,
                };
            });

            setLiveTimetable(updatedTimetable);
        };

        updateLiveSchedule(); // Initial check
        const intervalId = setInterval(updateLiveSchedule, 60000); // Update every minute

        return () => clearInterval(intervalId);
    }, []);

    const styles = getStyles(theme);

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.title}>Today's Full Schedule</Text>
                <Text style={styles.dateText}>Live updates based on system time</Text>

                <View style={styles.scheduleList}>
                    {liveTimetable.map((item, index) => (
                        <View
                            key={index}
                            style={[
                                styles.scheduleItem,
                                item.isCurrent ? styles.currentScheduleItem : styles.defaultScheduleItem,
                                // Responsive column layout for web
                                Platform.OS === 'web' && { width: '48%', marginBottom: 15, marginHorizontal: '1%' }
                            ]}
                        >
                            <View style={styles.timeContainer}>
                                <Ionicons name="time-outline" size={20} color={item.isCurrent ? theme.colors.card : theme.colors.primary} />
                                <Text style={[styles.timeText, { color: item.isCurrent ? theme.colors.card : theme.colors.primary }]}>{item.time}</Text>
                            </View>
                            <View style={styles.detailsContainer}>
                                <Text style={[styles.subjectText, { color: item.isCurrent ? theme.colors.text : theme.colors.text }]}>{item.subject}</Text>
                                <Text style={styles.locationText}>{item.location}</Text>
                            </View>
                        </View>
                    ))}
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const getStyles = (theme: Theme) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    scrollContent: {
        padding: 20,
        alignItems: Platform.OS === 'web' ? 'flex-start' : 'stretch',
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: theme.colors.text,
        marginBottom: 5,
        textAlign: 'left',
    },
    dateText: {
        fontSize: 14,
        color: theme.colors.secondaryText,
        marginBottom: 25,
        textAlign: 'left',
    },
    scheduleList: {
        width: '100%',
        flexDirection: Platform.OS === 'web' ? 'row' : 'column',
        flexWrap: Platform.OS === 'web' ? 'wrap' : 'nowrap',
        justifyContent: Platform.OS === 'web' ? 'space-between' : 'flex-start',
    },
    scheduleItem: {
        padding: 15,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        borderWidth: 1,
    },
    defaultScheduleItem: {
        backgroundColor: theme.colors.card,
        borderColor: theme.colors.border,
    },
    currentScheduleItem: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
        shadowColor: theme.colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 5,
    },
    timeContainer: {
        width: 70,
        alignItems: 'center',
    },
    timeText: {
        fontSize: 14,
        fontWeight: 'bold',
        marginTop: 4,
    },
    detailsContainer: {
        flex: 1,
        marginLeft: 15,
    },
    subjectText: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    locationText: {
        fontSize: 14,
        color: theme.colors.secondaryText,
        marginTop: 2,
    },
});

export default TimetableScreen;