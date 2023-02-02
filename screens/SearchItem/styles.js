import { StyleSheet, Dimensions} from 'react-native'
import { colours } from '../../constants'

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colours.white,
    },
    mainCover:{
        marginHorizontal: 20,
        alignItems: 'center',
    },
    headInnerCv:{
        width: '100%',
        top: 60,
    },
    headInner:{
        marginHorizontal: 20,
        flexDirection: 'row',
        // justifyContent: 'space-between'  
    },
    searchBarCover1:{
        flexDirection: 'row',
        width: '100%',
        height: 60,
        paddingHorizontal: 15,
        borderBottomColor: colours.gray3,
        borderBottomWidth: 5,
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
    searchBarCover1:{
        flexDirection: 'row',
        width: '100%',
        height: 60,
        paddingHorizontal: 15,
        borderBottomColor: colours.gray3,
        borderBottomWidth: 5,
        alignItems: 'center',
        marginBottom: 30
    },  
    searchCv:{
        marginHorizontal: 20,
        marginTop: 80
    },
    sbarIcon:{
        width: 16,
        height: 16,
        tintColor: colours.darkPurple 
    },
    mleft:{
        marginLeft: 10,
    },

    button: {
        position: 'absolute',  
        top: 20,
        right: 20,
        width: 45,
        height: 45,
        padding: 10,
    }, 
    modalTitle:{
        fontSize: 18,
        marginLeft: 10,
        color: colours.darkPurple
    },
    modalFont:{
        fontSize: 16,
        color: colours.darkPurple,
        marginTop: 20
    },   
    mb:{
        marginBottom: 5
    },
    dline:{
        height:0.5,
        width: '100%',
        backgroundColor: colours.gray3a
    },
    searchTag:{
        padding: 13,
        margin: 5,
        marginRight: 10,
        borderRadius:15,
        backgroundColor: colours.lightPurple2,
    },
    tagTxt:{
        color: colours.darkPurple, 
        fontSize: 12
    },
    searchTagPurple:{
        padding: 13,
        margin: 5,
        marginRight: 10,
        borderRadius:15,
        backgroundColor: colours.purple,
        color: colours.white,
    },
    tagTxtwhite:{
        color: colours.white, 
        fontSize: 12
    }
    
})

export default styles;