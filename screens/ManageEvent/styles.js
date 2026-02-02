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
    manageContain: {
        paddingVertical: 20,
        paddingHorizontal: 20,
        backgroundColor: colours.white,
    },
    mCV: {
        borderWidth: 1,
        borderColor: colours.gray0,
        borderRadius: 15,
        marginVertical: 0
    },
    innerMcv:{
        paddingVertical: 20,
        paddingHorizontal:10
    },
    innerMcv1:{
        borderColor: colours.gray0,
        borderTopWidth: 1,
        backgroundColor: colours.gray8,
        paddingVertical: 15,
        paddingHorizontal:20,
        borderBottomLeftRadius: 15,
        borderBottomRightRadius: 15
    },
    eCover:{
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',   
    },
    ePix:{
        width: 75,
        height: 75,
        borderRadius: 5,
        marginRight: 15
    },
    txtW:{width: '70%'},
    eventH1:{
        fontSize: 12,
        textTransform: 'capitalize',
        color: colours.darkPurple
    },
    eventH2:{
        fontSize: 10,
        color: colours.lightPurple1,
        textTransform: 'capitalize',
    },
    eventH3:{
        fontSize: 10,
        color: colours.purple,
        textTransform: 'capitalize',
    },
    counter:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    sec:{
        justifyContent: 'center',
        alignItems: 'center'
    },
    numUser:{
        fontSize: 28,
        color: colours.darkPurple
    },
    labelUser:{
        fontSize: 10,
        color: colours.purple
    },
    arrowLink:{
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        right: -10,
        top: -20,
        width:27,
        height: 27,
        borderRadius: 7,
        backgroundColor: colours.green,
    },
    marginFooter:{
        marginBottom: 170 
    }
})

export default styles;