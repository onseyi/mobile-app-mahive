import { StyleSheet, Dimensions } from 'react-native'
import { colours } from '../../constants'

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colours.lightPurple,
    },
    mainCover:{
        marginHorizontal:20,
    },
    bgColor:{
        paddingVertical:20,
        
    },    
    mH:{marginHorizontal: 20},
    line:{
        borderColor: colours.gray0, 
        borderBottomWidth: 1 
    },
    mCover:{
        marginHorizontal: 20,
        position: 'absolute',
        top: 40
    },
    headIcon:{
        width: 30,
        height: 30,
        backgroundColor: 'rgba(0,0,0, 0.4)',
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center'        
    },
    ImgSticky:{
        marginTop: -1000,
        paddingTop: 1000,
        alignItems: 'center',
        overflow: 'hidden',        
    },
    mHeadCover:{                            
        marginHorizontal:20,
        paddingVertical: 15,
        borderColor: colours.gray0,
        borderBottomWidth: 1, 
             
    },
    mHeadBg:{backgroundColor: 'white',},
    headCover:{
        flexDirection: 'row',
        justifyContent: 'space-between',   
        alignItems: 'center',                      
        marginVertical: 15        
    },
    soundIcon:{
        width: 45,
        height: 45,
        borderColor: colours.gray0,
        borderWidth: 1, 
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center'
    },
    w85:{
        width: '70%',
    },
    w30:{
        width: '30%',
    },
    txtM:{
        color: colours.darkPurple,
        fontSize: 15,
        textTransform: 'capitalize'
    },
    txtSub:{
        color: colours.purple,
        fontSize: 11
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.2)'
    },
    aName:{
        position: 'absolute',
        top: 180,
        right: 20,
        zIndex: 1
    },
    aNameSz:{
        color: 'white',
        textTransform: 'capitalize',
    },
    labelIcon:{
        width: 35,
        height: 35,         
    },
    showDate:{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 40,
        height: 40,
        borderTopLeftRadius: 8,
        borderBottomRightRadius: 10,
        backgroundColor: colours.white,
        justifyContent: 'center',
        alignItems: 'center'
    },
    monthTxt:{
        fontSize: 8,
        textTransform: 'uppercase',
        color: colours.darkPurple,
        margin: 0
    },
    dayTxt:{
        fontSize: 13,
        color: colours.purple      
    },
    aTxt:{
        fontSize: 9,
        textTransform: 'capitalize',
        color: colours.darkPurple
    },
    timer:{
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center'
    },
    artline:{
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 20
    },
    rMsg:{
        flex: 1,
        marginTop: 100,
        justifyContent: 'center',
        alignItems: 'center',
    },
    eMsg:{
        height: height * 0.35,
        marginVertical: 20,
        justifyContent: 'center',
        alignItems: 'center'
    },        
    btnLine:{
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colours.purple,
        borderRadius: 5,
        padding: 8
    },
    bTxt:{
        fontSize: 13,
        color: colours.purple
    },
    hiddenText:{
        opacity: 0, 
        height: 0
    },
})

export default styles;