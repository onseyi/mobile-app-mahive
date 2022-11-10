import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import Constants from 'expo-constants'
import { useNetInfo} from '@react-native-community/netinfo' 
import { colours } from '../constants'
import TextBold from '../constants/TextBold'

const OfflineNotice = () => {
    const netInfo = useNetInfo();
    
    if(netInfo.type !== "unknown" && netInfo.isInternetReachable === false)

    return (
        <View style={styles.container}>
        <TextBold style={styles.wtxt}>No Internet Connection</TextBold>
        </View>
    )

    return null;
}

export default OfflineNotice

const styles = StyleSheet.create({
    container: {
        backgroundColor: colours.purple,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        top: Constants.statusBarHeight,
        width: '100%',
        zIndex: 1
    },
    wtxt: {color: colours.white}
})