import { StyleSheet, Dimensions, Platform } from 'react-native'
import { colours } from '../../constants'

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colours.white
    },
    searchBarContain: {
        flexDirection: 'row',
        marginTop: 45,
        marginHorizontal: 20
    },
    searchBarCover:{
        flexDirection: 'row',
        width: '85%',
        height: 50,
        paddingHorizontal: 20,
        borderRadius: 10,
        borderColor: colours.gray3,
        borderWidth: 2,
        alignItems: 'center'
    },
    searchBarCover1:{
        flexDirection: 'row',
        width: 55,
        height: 53,
        paddingHorizontal: 20,
        borderRadius: 8,
        borderColor: colours.gray3,
        borderWidth: 2,
        alignItems: 'center',
        justifyContent: 'center'
    },
    sbarIcon:{
        width: 16,
        height: 16,
        tintColor: colours.darkPurple 
    },  
    mleft:{
        marginLeft: 10,
    },  
    filterCover:{
        width: '15%',
        height: 50,
        backgroundColor: colours.lightPurple,
        borderRadius: 10,
        marginLeft: 10,
        justifyContent: 'center',
        alignItems: 'center'
    },
    sliderBCover:{
        marginVertical: 20,
        backgroundColor: colours.lightPurple,
        borderColor: colours.gray0,
        borderBottomWidth:1,
        borderTopWidth: 1,        
    },
    sliderBInner:{
        marginHorizontal: 20,
        marginVertical: 10
    },
    sliderBCover1:{},
    mainCover:{
        marginHorizontal: 20
    },
    mTop:{ marginTop: 10 },
    headCover:{
        flexDirection: 'row',
        justifyContent: 'space-between',                          
        marginBottom: 15        
     },
    headCover1:{
        flexDirection: 'row',
        justifyContent: 'space-between',                          
        marginVertical: 20,       
     },
    headTitle:{
        fontSize: 15,
        color: colours.darkPurple
     },
    headAll:{ 
        color:colours.gray,
        fontSize: 12
    },
    artistCv:{
        backgroundColor: colours.lightPurple,
        borderColor: colours.gray0,
        borderBottomWidth:1,
        borderTopWidth: 1,
        marginBottom:15
    },
    artistInner:{
        marginHorizontal: 20,
        marginVertical: 12
    },
    searchBarContain: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: Platform.OS === "android" ? 35 : 45,
        paddingVertical: 15,
        marginHorizontal: 20
    },
    szTxt: {
        fontSize: 20,
        color: colours.darkPurple
    },
    szTxtC: {
        fontSize: 20,
        color: colours.darkPurple,
        textTransform: "capitalize"
    },
    szTxt1: {
        fontSize: 12,
        marginTop: 3,
        color: colours.lightPurple1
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