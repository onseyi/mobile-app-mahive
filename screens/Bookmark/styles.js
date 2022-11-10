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
    bmarkContain: {
        paddingVertical: 20,
        paddingHorizontal: 20,
        backgroundColor: colours.white,
        height: '100%'
    },
    eCover:{
        flexDirection: 'row',
        justifyContent: 'center',
        width: '100%',
        alignItems: 'center',
        marginVertical: 10,
        borderRadius: 10        
    },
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
    ePix:{
        width: 40,
        height: 40,
        borderRadius: 5,
        marginRight: 20
    },
    txtW:{width: '80%'},
    mH:{marginHorizontal: 10},
    line:{
        borderColor: colours.gray0, 
        borderBottomWidth: 1 
    },
})

export default styles;