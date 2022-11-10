import { StyleSheet, Dimensions} from 'react-native'
import { colours } from '../../constants'

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colours.white,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 25

    },

    eventH1:{
        fontSize: 16,
        textTransform: 'capitalize',
        color: colours.darkPurple
    },
    eventH2:{
        fontSize: 14,
        color: colours.gray,
        marginVertical: 5,
        textTransform: 'capitalize',
        textAlign: 'center'
    },
    eventH3:{
        fontSize: 12,
        color: colours.purple,
        marginVertical: 5,
        textTransform: 'capitalize',
        textAlign: 'center'
    },
    checkoutCv:{
        paddingVertical: 30,    
    },
    submitBtn:{
        width: 320,
        height: 57,
        backgroundColor: colours.purple,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        color: colours.white
    },
    fontColor:{
        color: 'white',
        fontSize: 16
    },
    btnTxt:{
        flexDirection: 'row',
        alignItems: 'center'
    },
    mr:{marginRight:2},
    ml:{marginLeft: 2 }
})

export default styles;