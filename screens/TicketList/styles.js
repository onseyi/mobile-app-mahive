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
  TicketContain: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    backgroundColor: colours.white,
    height: '100%'
  },

  TicketCv:{
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius:10,
    backgroundColor: colours.lightPurple2,
    marginVertical: 20,
    width: 350, 
    height: 120
  },

  ticketSec:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  TicBoxRight:{
    position: 'relative',
    top: -35,
    backgroundColor: 'white',
    borderBottomRightRadius: 30,
    borderBottomLeftRadius: 30,
    width: 30,
    height: 20,
    zIndex: 10
  },
  TicBoxLeft:{
    position: 'relative',
    top: 55,
    backgroundColor: 'white',
    borderTopRightRadius: 30,
    borderTopLeftRadius: 30,
    width: 30,
    height: 20
  },
  rline:{
    position: 'relative',
    top: 12,
    right: 30,
    width: 90,
    transform: [{ rotate: '90deg' }],
    borderRadius: 1, 
    borderWidth: 1, 
    borderColor: colours.lightPurple3,
    borderStyle: 'dotted' 
  },
  eventH1:{
    fontSize: 12,
    textTransform: 'capitalize',
    color: colours.darkPurple
  },
  widH1:{width: 200, marginRight: 55},
  eventH2:{
    fontSize: 12,
    textTransform: 'capitalize',
    color: colours.lightPurple1
  },
  eventH2a:{
    fontSize: 12,
    textTransform: 'capitalize',
    color: colours.darkPurple
  },
  eventH3:{
    fontSize: 10,
    color: colours.purple,
    textTransform: 'capitalize',
  }
})

export default styles;