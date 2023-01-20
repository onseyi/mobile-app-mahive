import { StyleSheet, Dimensions} from 'react-native'
import { colours } from '../../constants'

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colours.white,
    },
    mainCover:{
        marginHorizontal:20,
    },
    headList:{
        marginTop: 30,
        paddingVertical: 25,
        backgroundColor: colours.white,
        borderColor: colours.gray0,
        borderBottomWidth: 1,
    },
    headInner:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    headTxt:{
        color: colours.darkPurple,
        width: '100%',
        textAlign: 'center'
    },
    w10:{width: '10%'},
    w80:{width: '80%'},
    bgColor:{
        paddingVertical:20,
        // backgroundColor: colours.lightPurple,
        // height: height
    },
    bgColorInner:{
        paddingVertical:10,
        backgroundColor: colours.lightPurple,
        borderColor: colours.gray0,
        borderBottomWidth: 1,
        zIndex: 2
    },
    searchBarCover:{
        flexDirection: 'row',
        width: '85%',
        height: 50,
        paddingHorizontal: 20,
        marginTop: 10,
        marginBottom: 10,
        marginHorizontal: 30,
        borderRadius: 30,
        borderColor: colours.gray3,
        backgroundColor: colours.white,
        borderWidth: 2,
        alignItems: 'center'
      },
      sbarIcon:{
        position: 'absolute',
        top: 21,
        left: 40,
        zIndex: 3,
        width: 16,
        height: 16,
        tintColor: colours.darkPurple 
    },  
    mleft:{
        marginLeft: 10,
    },
    sLoader:{
        marginVertical: 25,
        alignItems: 'center'
    },
})

export default styles;