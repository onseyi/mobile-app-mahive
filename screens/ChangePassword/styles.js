import { StyleSheet, Dimensions, Platform} from 'react-native'
import { colours } from '../../constants'

const { width } = Dimensions.get("window");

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
    mContain: {
        paddingVertical: 20,
        paddingHorizontal: 20,
        backgroundColor: colours.white,
        height: '100%'
    },
    eventH2:{
        fontSize: 16,
        textTransform: 'capitalize',
        color: colours.darkPurple,
        marginBottom: 5
    },
    eventH3:{
        fontSize: 12,
        color: colours.lightPurple1,
        textTransform: 'capitalize',
        marginVertical: 8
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
      noticeTx:{
        marginTop: 40,
        marginBottom: 10,
        fontSize: 14,
        marginRight: 13
      },
      hiddenText:{
        opacity: 0, 
        height: 0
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