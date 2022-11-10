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
        justifyContent: 'space-between'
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
        backgroundColor: colours.lightPurple,
        height: height
    },
    mH:{marginHorizontal: 20},
    line:{
        borderColor: colours.gray0, 
        borderBottomWidth: 1 
    },    
    aTxt:{
        fontSize: 9,
        textTransform: 'capitalize',
        color: colours.darkPurple
    },
    artline:{
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 20
    }
})

export default styles;