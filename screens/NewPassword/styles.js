import { StyleSheet, Dimensions} from 'react-native'
import { colours } from '../../constants'

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colours.white,
        justifyContent: 'center',
    },
    mainCover:{
        marginHorizontal: 20,
        alignItems: 'center',
    },
    headInnerCv:{
        width: '100%',
        position: 'absolute',
        top: 60,
    },
    headInner:{
        marginHorizontal: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        
    },
    logoSz:{
        width: 150,
        height: 150,
        marginBottom: 20
    },
    inputField:{
        width: 350,
        height: 60,
        backgroundColor: colours.white2,
        borderColor: colours.white2,
        borderRadius: 6,
        paddingHorizontal: 25,
        marginVertical: 10,
        fontFamily: 'Montserrat',
    },
    toggle:{
        position: "absolute",
        right:5,
        bottom: 20,
        height: 30,
        width: 30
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
    linkDetail:{
        marginTop: 25,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cPurple:{color: colours.purple},
    mTxt:{
        color: colours.darkPurple,
        marginLeft: 10,
        marginVertical: 5
    },
    sTxt:{
        position: 'relative',
        top: 4,
        left: 3,
        color: colours.purple,        
    },
    fontValidate:{
        color: colours.darkRed,
        fontSize: 12    
    },
    title:{
        fontSize: 15,
        color: colours.darkPurple, 
    },
    stitle:{
        marginVertical: 10,
        fontSize: 12,
        color: colours.gray5, 
        marginBottom: 8,
        textAlign: 'center',
        width: 350
    },
    hiddenText:{
        opacity: 0, 
        height: 0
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