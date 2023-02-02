import { StyleSheet, Dimensions, Platform} from 'react-native'
import { colours } from '../../constants'

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colours.white,
        paddingTop: Platform.OS === "android" ? 0 : 15
    },
    mainCover:{
        marginHorizontal:25,
    },    
    headList:{
        marginTop: 20,
        paddingVertical: 25,
        backgroundColor: colours.white,
        borderColor: colours.gray0,
        borderBottomWidth: 1,
    },
    headInner:{
        flexDirection: 'row',
        justifyContent: 'space-between'
    },    
    headTxt:{
        color: colours.darkPurple,
        width: '100%',
        textAlign: 'center'
    },
    w10:{width: '10%'},
    w80:{width: '80%'},   
    w70:{width: '70%'},  
    w60:{width: '60%'},  
    w20:{width: '20%'},
    subTitle:{
        paddingVertical: 35,
        backgroundColor: colours.gray8,
        borderBottomColor: colours.gray0,
        borderBottomWidth: 1,
    },
    innerTitle:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '95%',
    },
    eventH0:{
        fontSize: 14,
        textTransform: 'capitalize',
        color: colours.darkPurple
    },
    eventH1:{
        fontSize: 13,
        textTransform: 'capitalize',
        color: colours.darkPurple
    },
    eventH1a:{
        fontSize: 12,
        textTransform: 'capitalize',
        color: colours.purple
    },
    eventH2:{
        fontSize: 10,
        color: colours.gray,
        textTransform: 'capitalize',
    },
    eventH2a:{
        fontSize: 10,
        color: colours.purple,
        textTransform: 'capitalize',
    },    
    eventH3:{
        fontSize: 11,
        color: colours.lightPurple1,
        textTransform: 'capitalize',
    },
    chatBody:{
        borderColor: colours.gray0,
        borderTopWidth: 1,
        backgroundColor: colours.white,
        height: 130,
    },
    chatCover:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 10,
        width: '100%', 
    },
    dline:{
        borderColor: colours.gray0,
        borderBottomWidth: 1,
        paddingBottom: 5
    },
    usrSz:{
        borderRadius: 50,
        width: 37,
        height: 37, 
        borderWidth: 1, 
        borderColor: 'white'
    },
    submitBtn:{
        width: '16%',
        height: 55,
        backgroundColor: colours.purple,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        color: 'white'
    },
    submitBtn1:{
        width: '16%',
        height: 55,
        backgroundColor: colours.lightPurple1,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        color: 'white'
    },
    mBox:{
        textAlignVertical: 'top',
        width: '100%',
        height: 90,
        padding: 10,
        borderRadius: 5,
        backgroundColor: colours.white2,
        borderWidth: 1, 
        borderColor: colours.gray4
    },
    w65:{width: '65%'},
    hiddenText:{
        opacity: 0, 
        height: 0
    },
})

export default styles;