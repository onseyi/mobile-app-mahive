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
    height: 200
  },

  ticketSec:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  ticketSec1:{
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 10,
      marginBottom: 10,
  },
  ticketSec2:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 20 
  },
  TicBoxRight:{
    backgroundColor: colours.white,
    borderBottomRightRadius: 30,
    borderTopRightRadius: 30,
    width: 20,
    height: 30
  },
  TicBoxLeft:{
    backgroundColor: colours.white,
    borderBottomLeftRadius: 30,
    borderTopLeftRadius: 30,
    width: 20,
    height: 30
  },
  tline:{
      color: colours.lightPurple3
  },
  eventH1:{
    fontSize: 14,
    textTransform: 'capitalize',
    color: colours.darkPurple
  },
  widH1:{width: 270},
  eventH2:{
    fontSize: 12,
    textTransform: 'capitalize',
    color: colours.lightPurple1
  },
  eventH2a:{
    fontSize: 12,
    color: colours.darkPurple
  },
  eventH3:{
    fontSize: 10,
    color: colours.purple,
    textTransform: 'capitalize',
  },  
 numUser:{
  fontSize: 30,
  color: colours.purple
}

})

export default styles;