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
    eventH3a:{
        fontSize: 12,
        color: colours.lightPurple1,
        marginVertical: 8
    },
    eventH3b:{
        fontSize: 12,
        color: colours.lightPurple1,
    },
    dline:{
        borderColor: colours.lightPurple2,
        borderBottomWidth: 1,
        marginVertical: 15
    },
    modalView: {
      width: width,
      height: height,
      backgroundColor: colours.white,
      borderTopRightRadius:20,
      borderTopLeftRadius:20,
      padding: 35,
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
  button: {
    position: 'absolute',  
    top: 40,
    right: 20,
    width: 45,
    height: 45,
    padding: 10,
  }, 
  mTop:{
    marginTop: 50
  }
})

export default styles;