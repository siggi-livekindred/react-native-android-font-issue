import {StyleSheet, Text, View} from "react-native";
import {useFonts} from "expo-font";


export default function Index() {
    const [loaded] = useFonts({
        ['ABCDiatype-Semibold']: require('../assets/fonts/ABCDiatype-Semibold.otf'),
    });


    if (!loaded) {
        return null;
    }

    return (
        <View style={styles.container}>
            <View style={styles.row}>
                <Text style={styles.textA}>Available to book</Text>
            </View>
            <View style={styles.row}>
                <Text style={styles.textB}>Available to book</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
        gap: 32,
    },
    row: {
        flexDirection: 'row',
        gap: 16,
        borderWidth: 1,
        borderColor: '#DDD'
    },
    textA: {
        fontFamily: 'ABCDiatype-Semibold',
        // only difference is line height!
        lineHeight: 36,
        backgroundColor: '#FEFEFE'
    },
    textB: {
        fontFamily: 'ABCDiatype-Semibold',
        backgroundColor: '#FEFEFE'
    }
})
