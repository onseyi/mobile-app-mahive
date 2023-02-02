import { StyleSheet, Dimensions, Platform} from 'react-native'
import { colours } from '../../constants'

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
      flex: 1,
      backgroundColor: colours.white,
      alignItems: 'center'
  },
  panelHeader:{
    backgroundColor: colours.purple,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    width,
    height: Platform.OS === "android" ? 280 : 300
  },
  wTxt:{
    color: colours.white
  },
  sTxt:{
    color: colours.darkPurple2
  },
  userSz:{
    borderRadius: 50,
    width: 85,
    height: 85, 
    borderWidth: 1, 
    borderColor: 'white'        
  },
  avatar:{
    position: 'relative',
    marginBottom: 5
  },
  aPosition:{
    position: 'absolute',
    right: 2,
    bottom: 2,
    backgroundColor: 'white',
    borderRadius: 50,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center'
  },
  indicator:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 45,
    width,
    height: 100,
    borderColor: colours.gray0,
    borderBottomWidth: 1,
  },
  sec:{
    justifyContent: 'center',
    alignItems: 'center'
  },
  numUser:{
    fontSize: 30,
    color: colours.darkPurple
  },
  labelUser:{
    fontSize: 10,
    color: colours.purple
  },
  listCover:{
    flex: 1,
    width,
    height: '100%',
    backgroundColor: colours.lightPurple
  },
  listInner:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 25,
    paddingHorizontal: 20,
    borderColor: colours.gray0,
    borderBottomWidth: 1,
    marginHorizontal: 20, 
    marginBottom: 45, 
  },
  listRow:{
    flexDirection: 'row',
    alignItems: 'center'
  },
  iconCv:{
    width: 40,
    height: 40,
    borderRadius: 5,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colours.lightPurple2
  },
  iconSz:{
      width: 18,
      height: 18, 
  }
})

export default styles;