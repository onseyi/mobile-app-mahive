import { StyleSheet, Dimensions} from 'react-native'
import { colours } from '../../constants'

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colours.white,
        alignItems: 'center',
        justifyContent: 'center',
      },
      section1:{
          flex:0.1, 
          marginTop: 30,
          alignItems: 'center',
          justifyContent: 'center',
      },
      section2:{
          flex:1, 
          marginTop: 30,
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
      labelHeader:{
        flex: 1, 
        backgroundColor: colours.white
      },
      innerHeader:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 35,
        paddingHorizontal: 20,
        backgroundColor: colours.purple
      },
      labelText:{
        color: colours.white,
        fontSize: 16,
      },
      labelSub:{
        color: colours.white,
        fontSize: 12,
      },
      labelIcon:{
        width: 50,
        height: 50,          
      },
      listCover:{
        flex: 1,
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
        marginHorizontal: 20 
      },
      tabLink:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 30,
        paddingHorizontal: 40,
        marginBottom: 40,
        backgroundColor: colours.lightPurple2a
      },
      sLoader:{
        marginVertical: 16,
        alignItems: 'center'
      },
      searchBarContain: {
          flexDirection: 'row',
          marginTop: 52,
          marginHorizontal: 20
      },
      searchBarCover:{
          flexDirection: 'row',
          width: '100%',
          height: 50,
          paddingHorizontal: 20,
          borderRadius: 30,
          borderColor: colours.gray3,
          borderWidth: 2,
          alignItems: 'center'
      },
      sbarIcon:{
          width: 16,
          height: 16,
          tintColor: colours.darkPurple 
      },
      mleft:{
          marginLeft: 10,
      },
})

export default styles;