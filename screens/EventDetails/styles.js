import { StyleSheet, Dimensions, Platform} from 'react-native'
import { colours } from '../../constants'

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colours.white,
    },
    mainCover:{
        marginHorizontal: 20
    },
    mVert:{
        marginVertical: 20
    },
    mVert1:{
        marginTop: 20,
        marginBottom: 5,
    },
    mCover:{
        marginHorizontal: 20,
        position: 'absolute',
        top: 40
    },
    markCv:{
        position: 'absolute', 
        right: 15, 
        top:38, 
        zIndex:10
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.1)'
    },
    eventImg:{
        width: '100%',
        height: 280,
    },
    eventDes:{
        fontSize: 14,
        color: colours.gray6,
        lineHeight: 20,        
    },
    ImgSticky:{
        marginTop: -1000,
        paddingTop: 1000,
        alignItems: 'center',
        overflow: 'hidden',        
    },
    headCover:{
        flexDirection: 'row',
        justifyContent: 'space-between',   
        alignItems: 'center',                      
        marginVertical: 15        
     },
    headIcon:{
        width: 32,
        height: 32,
        backgroundColor: 'rgba(0,0,0, 0.4)',
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center'        
    },
    headTitle:{
        fontSize: 17,
        textTransform: 'capitalize',
        color: colours.darkPurple
    },
    headTitle1:{
        fontSize: 15,
        textTransform: 'capitalize',
        color: colours.darkPurple
    },
    viewerCv:{
        flexDirection: 'row',
        width: '88%',
        // alignItems: 'center'        
    },
    vCount:{
        position:'relative', 
        left:-35, 
        flexDirection: 'row',
        alignItems: 'center',
        // width: '30%' 
    },
    viewerCount:{
        width: 35,
        height: 35,
        borderRadius: 50,
        backgroundColor: colours.purple,
        justifyContent: 'center',
        alignItems: 'center',
        color: colours.lightPurple,
        borderColor: colours.white,
        borderWidth: 1,
        marginRight: 10        
    },
    locationCv:{
        borderTopWidth:1,
        borderTopColor: colours.gray0,
        marginVertical: 3        
    },
    w85:{
        width: '85%',
    },
    bkMark:{
        width:16,
        height:16,
        tintColor: colours.white
    },
    btnLine:{
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colours.purple,
        borderRadius: 5,
        padding: 8
    },
    bTxt1:{
        fontSize: 12,
        color: colours.purple
    },
    bTxt:{
        fontSize: 13,
        color: colours.purple
    },
    infoCover:{
        flexDirection: 'row',
        alignItems: 'center',
        // marginVertical: 15
    },
    infoInner:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    infoWd:{
        marginVertical: 20,
        width: '70%'
    },
    InfoIcon:{
        width: 45,
        height: 45,
        backgroundColor: colours.lightPurple,
        borderRadius: 50,
        marginRight: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 7
    },
    infoArrow:{
        justifyContent: 'center',
        alignItems: 'center',
        width: 40,
        height: 40,
        borderWidth: 1,
        borderColor: colours.gray0,
        borderRadius: 50,
    },
    infoTxt:{
        fontSize: 13,
        color: colours.purple        
    },
    infoSub:{
        fontSize: 12,
        textTransform: 'capitalize',
        color: colours.gray5
    },
    cap:{
        textTransform: 'capitalize',
    },
    submitBtn:{
        width: '100%',
        height: 55,
        backgroundColor: colours.purple,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        color: 'white'
    },
    submitBtn1:{
        width: '100%',
        height: 55,
        backgroundColor: colours.lightRed,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        color: 'white'
    },
    fontColor:{
        color: 'white',
        fontSize: 16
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
    mapCover:{
        marginHorizontal: 20,
        marginVertical: 20,
        borderRadius: 6,
        overflow: 'hidden'        
    },
    mapInner:{
        width: '100%',
        borderRadius: Platform.OS === "android" ? 40 : 10,
        padding: 20,
        height: 180        
    },
    mapIcon:{
        position: 'absolute',
        right: 10,
        bottom: 15,
        width: 40,
        height: 40,
        borderRadius: 50,
        backgroundColor: colours.purple,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: colours.white 
    },
    ticketCv:{
        borderColor: colours.gray0,
        borderTopWidth: 1,
        backgroundColor: colours.lightPurple,
        paddingVertical: 15,
        marginTop: 10        
    },
    noTicketCv:{
        marginBottom: 20
    },
    msgCancel:{
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colours.lightRed,
        padding: 10,
        textAlign: 'center'
    },
    cancelTxt:{
        color: colours.darkRed2,
        fontSize: 11,
        textTransform: 'uppercase'
    },
    msgPospone:{
        justifyContent: 'center',        
        alignItems: 'center',
        backgroundColor: colours.lightRed,
        padding: 10,
        textAlign: 'center'
    },
    posponeTxt:{
        color: colours.darkBrown,
        fontSize: 11,
        textTransform: 'uppercase'
    },
    hiddenText:{
        opacity: 0, 
        height: 0
    },
    noUser:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '52%'
    },
    aItems:{alignItems: 'center'},
    readm:{color: colours.purple, marginVertical: 10},
    mb10:{marginBottom: 18},
    noticeCv:{
        // borderBottomWidth: 1,
        borderBottomColor:  colours.gray0,
        // marginBottom: 20,
    },
    noticeInner:{
        width: '100%',
        height: 100,
        backgroundColor: colours.lightPurple,
        borderRadius: 10,
        marginVertical: 5,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20
    },
    noticeSec:{
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    noticeWd:{width: '25%'},
    noticeWd1:{width: '70%'},
    noticeTick:{
        width: 60,
        height: 60,
        borderRadius: 50,
        backgroundColor: colours.white,
        justifyContent: 'center',
        alignItems: 'center' 
    },
    enoticeInner:{
        width: '100%',
        height: 90,
        backgroundColor: colours.white,
        borderColor: colours.gray0,
        borderWidth: 1,
        borderRadius: 10,
        marginVertical: 25,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10
    },
    enoticeSec:{
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    enoticeWd:{width: '25%'},
    enoticeWd1:{width: '75%'},
    infoWd1:{
        marginVertical: 20,
        width: '100%'
    },
    enoticeTick:{
        width: 60,
        height: 60,
        borderRadius: 50,
        backgroundColor: colours.lightPurple,
        justifyContent: 'center',
        alignItems: 'center' 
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
      modalView: {
          width: width,
          height: height * 0.72,
          backgroundColor: colours.white,
          borderTopRightRadius:20,
          borderTopLeftRadius:20,
          padding: 35,
      },    
      modalTitle:{
        fontSize: 18,
        color: colours.darkPurple
      },
      modalSub:{
          fontSize: 13,
          color: colours.darkPurple,
          marginBottom: 15
      },
      button: {
        position: 'absolute',  
        top: 20,
        right: 20,
        width: 45,
        height: 45,
        padding: 10,
    },   
    inputField:{
        width: 350,
        height: 60,
        backgroundColor: colours.white2,
        borderColor: colours.white2,
        borderRadius: 6,
        paddingHorizontal: 25,
        marginVertical: 10,
    },    
    submitBtn:{
        width: '100%',
        height: 62,
        backgroundColor: colours.purple,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        marginVertical: 10,
        color: 'white'
    },
    fontColor:{
        color: 'white',
        fontSize: 15
    }, 
    infoTitle1:{
        fontSize: 12,
        color: colours.darkPurple        
    },

    infoTxt1:{
        fontSize: 10,
        color: colours.purple        
    },
    infoSub1:{
        fontSize: 9,
        textTransform: 'capitalize',
        color: colours.gray5
    },     
    greenMsg:{
        color: colours.purple,
        fontSize: 12    
    },
    redMsg:{
        color: colours.darkRed,
        fontSize: 12    
    }
})

export default styles;