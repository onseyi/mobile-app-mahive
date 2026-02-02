import { StyleSheet, Dimensions, Platform} from 'react-native'
import { colours } from '../../constants'

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colours.white,
        alignItems: 'center'
    },
    mainCover:{
        marginVertical: 10,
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



    labelHeader:{
        flex: 1, 
        backgroundColor: colours.white
    },
    listCover:{
        flex: 1,
        height: '100%',
        backgroundColor: colours.lightPurple
    },

    section2:{
        flex:1, 
        // marginTop: 30,
        width:"100%"
    },
    activeTabTextColor: {
        color: colours.purple,
        fontSize: 13,
        fontFamily: 'Montserrat',
    },
    tabTextColor: {
        color: colours.gray8a,
        fontSize: 13,
        fontFamily: 'Montserrat',
    },
    searchTxt:{
        height: 50,
        paddingHorizontal: 15,
        borderBottomColor: colours.gray3,
        borderBottomWidth: 2,
        fontFamily: 'Montserrat',
    }
})

export default styles;