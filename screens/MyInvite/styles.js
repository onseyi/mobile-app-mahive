import { StyleSheet, Dimensions, Platform} from 'react-native'
import { colours } from '../../constants'

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colours.white,
        alignItems: 'center'
    },
    pHeader:{
      backgroundColor: colours.purple,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 20,
      width,
      height: Platform.OS === "android" ? 130 : 140
    },
    
    headerSec:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%'
    },
    usrSz:{
      borderRadius: 50,
      width: 30,
      height: 30, 
      borderWidth: 1, 
      borderColor: 'white'
    },
    wTxt:{
      color: colours.white
    },
    sTxt:{
      color: colours.darkPurple
    },
    subTitle:{
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width,
      height: 50,
      paddingHorizontal: 20,
      backgroundColor: colours.lightPurple,
      borderColor: colours.gray0,
      borderBottomWidth: 1,
    },
    inviteContain: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        backgroundColor: colours.white,
        // height: '100%'
    },
    iCover:{
        flexDirection: 'row',
        // justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        marginVertical: 10,
        borderRadius: 10        
    },
    inviteIcon:{
        justifyContent: 'center',
        alignItems: 'center',
        width: 120,
        height: 95,
        borderRadius: 5,
        backgroundColor: colours.lightPurple2,
        marginRight: 20
    },
    txtW:{width: '60%'},
    eventH2:{
        fontSize: 12,
        textTransform: 'capitalize',
        color: colours.darkPurple
    },
    eventH3:{
        fontSize: 10,
        color: colours.lightPurple1,
        textTransform: 'capitalize',
    }, 
    eventH3a:{
        fontSize: 12,
        color: colours.purple,
        textTransform: 'uppercase',
    },  
    mH:{marginHorizontal: 10},
    line:{
        borderColor: colours.gray0, 
        borderBottomWidth: 1 
    },

    noticeBx:{
      justifyContent: 'center',
      marginVertical: 20,
      marginHorizontal: 20,
      paddingHorizontal: 15,
      backgroundColor: colours.white,
      height: 90,
      borderLeftColor: colours.purple,
      borderLeftWidth: 5,
      shadowColor: colours.gray9,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.8,
      elevation: 8      
    },
    noticeIn:{
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '72%',
    },
    noticeTx:{
      fontSize: 12,
      marginRight: 13
    },
    noticeBtn:{
      justifyContent: 'center',
      alignItems: 'center',
      fontSize: 12,
      borderColor: colours.purple,
      paddingHorizontal: 15,
      paddingVertical: 10,
      borderWidth: 3,
      borderRadius: 12,
      color: colours.purple,
    },
    modal: {
      backgroundColor: 'rgba(0,0,0,0.5)',
      margin: 0
    },
    centeredView: {
        flex: 1,
        justifyContent: "flex-end",
        alignItems: "center",
    },
    modelBackDrop:{
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        height: '100%',
        justifyContent: "flex-end",
    },
    modalView: {
        width: width,
        height: height * 0.52,
        backgroundColor: colours.white,
        borderTopRightRadius:20,
        borderTopLeftRadius:20,
        padding: 35,
    },    
    modalTitle:{
      fontSize: 18,
      color: colours.darkPurple
    },
    modalSub:{
        fontSize: 13,
        color: colours.darkPurple,
        marginBottom: 15
    },
    button: {
        position: 'absolute',  
        top: 20,
        right: 20,
        width: 45,
        height: 45,
        padding: 10,
    }, 
    mainCover:{
      marginHorizontal: 20,
      alignItems: 'center',
    },
    inputField:{
      width: '100%',
      height: 60,
      backgroundColor: colours.white2,
      borderColor: colours.white2,
      borderRadius: 6,
      paddingHorizontal: 25,
      marginVertical: 10,
      fontFamily: 'Montserrat',
    },    
    submitBtn:{
      width: '100%',
      height: 62,
      backgroundColor: colours.purple,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
      marginVertical: 10,
      color: 'white'
    },
    fontColor:{
      color: 'white',
      fontSize: 15
    },   
    greenMsg:{
      color: colours.purple,
      fontSize: 12    
    },
    redMsg:{
        color: colours.darkRed,
        fontSize: 12    
    }
  })

export default styles;