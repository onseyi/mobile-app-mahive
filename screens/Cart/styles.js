import { StyleSheet, Dimensions, Platform } from 'react-native'
import { colours } from '../../constants'

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colours.white,
        paddingTop: Platform.OS === "android" ? 0 : 15
    },
    mainCover: {
        marginHorizontal: 25,
    },
    headList: {
        marginTop: 20,
        paddingVertical: 25,
        backgroundColor: colours.white,
        borderColor: colours.gray0,
        borderBottomWidth: 1,
    },
    headInner: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    headTxt: {
        color: colours.darkPurple,
        width: '100%',
        textAlign: 'center'
    },
    w10: { width: '10%' },
    w80: { width: '80%' },
    w70: { width: '70%' },
    w20: { width: '20%' },
    subTitle: {
        paddingVertical: 35,
        backgroundColor: colours.gray8,
        borderBottomColor: colours.gray0,
        borderBottomWidth: 1,
    },
    eventH0: {
        fontSize: 14,
        textTransform: 'capitalize',
        color: colours.darkPurple
    },
    eventH0a: {
        fontSize: 15,
        textTransform: 'capitalize',
        color: colours.darkPurple
    },
    eventH1: {
        fontSize: 12,
        textTransform: 'capitalize',
        color: colours.darkPurple
    },
    eventH1a: {
        fontSize: 15,
        textTransform: 'capitalize',
        color: colours.purple
    },
    eventH2: {
        fontSize: 10,
        color: colours.purple,
        textTransform: 'capitalize',
    },
    eventH3: {
        fontSize: 10,
        color: colours.lightPurple1,
        textTransform: 'capitalize',
    },
    ticSec: {
        paddingVertical: 30,
        backgroundColor: colours.white,
        borderTopColor: colours.gray0,
        borderBottomColor: colours.gray0,
        borderBottomWidth: 1,
    },
    tickInner: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
    },
    tickInner1: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginVertical: 10
    },
    dropdownCover: {
        marginVertical: 20
    },
    dropdownSty: {
        backgroundColor: colours.lightPurple,
        color: colours.purple,
        borderColor: colours.gray,
        height: 150,
        minHeight: 150
    },
    dropdownBtn: {
        marginVertical: 10,
        color: colours.gray1,
        backgroundColor: colours.gray4,
        borderRadius: 2,
        width: 50,
        borderWidth: 1,
        borderColor: colours.gray3
    },
    checkoutCv: {
        paddingVertical: 25,
    },
    submitBtn: {
        width: '100%',
        height: 55,
        backgroundColor: colours.purple,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        color: colours.white
    },
    fontColor: {
        color: 'white',
        fontSize: 16
    },
    num: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colours.gray4,
        height: 40,
        width: 40,
        borderRadius: 50,
        borderColor: colours.gray3,
        borderWidth: 1,
    },
    loading: {
        position: 'absolute',
        top: '50%',
        zIndex: 1,
        alignSelf: 'center'
    }
})

export default styles;