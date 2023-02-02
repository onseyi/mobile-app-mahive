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
    mainCover1:{
        marginHorizontal:20,
    },    
    headList:{
        marginTop: 45,
        backgroundColor: colours.white,
    },
    headInner:{
        flexDirection: 'row',
    },    
    headTxt:{
        color: colours.darkPurple,
        width: '100%',
        textAlign: 'center'
    },
    w10:{width: '10%'},
    w80:{width: '80%'},   
    w70:{width: '70%'},  
    w20:{width: '20%'},
    subTitle:{
        paddingVertical: 20,
        backgroundColor: colours.gray8,
        borderBottomColor: colours.gray0,
        borderBottomWidth: 1,
    }, 
    mTitle:{ 
        marginHorizontal: 20,
        marginVertical: 20
     },
    eventH0:{
        fontSize: 20,
        textTransform: 'capitalize',
        color: colours.darkPurple,
        lineHeight: 30, 
    },
    eventH1:{
        fontSize: 15,
        textTransform: 'capitalize',
        color: colours.darkPurple
    },
    eventH1a:{
        fontSize: 15,
        textTransform: 'capitalize',
        color: colours.purple
    },
    eventH2:{
        fontSize: 14,
        color: colours.purple,
        textTransform: 'capitalize',
    },
    eventH3:{
        fontSize: 12,
        color: colours.lightPurple1,
        textTransform: 'capitalize',
        marginVertical: 2
    },  
    eventH3a:{
        fontSize: 10,
        color: colours.lightPurple1,
        textTransform: 'capitalize',
    },      
    decSection:{
        height: '100%',
        paddingVertical: 20,
        backgroundColor: colours.white,
        borderTopColor: colours.gray0,
        borderBottomColor: colours.gray0,
        borderBottomWidth: 1,
    },
    eventDes:{
        fontSize: 14,
        color: colours.gray6,
        lineHeight: 23,        
    },
})

export default styles;