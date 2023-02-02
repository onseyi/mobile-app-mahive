import { StyleSheet, Dimensions} from 'react-native'
import { colours } from '../../constants'

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colours.purple,
        alignItems: 'center',
    },
    cover:{
        flex: 0.9,
        justifyContent: 'center',
    },
    headerSec:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%'
    },
    pHeader:{
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
        width,
        height: 130
    },    
    innerInviteCv:{
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius:10,
        width: 350, 
        height: 650
    },  
    inviteCv:{
        paddingHorizontal: 20,
    }, 
    ticInviteCv:{
        width: '100%',
        backgroundColor: colours.lightPurple2,
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
    }, 
    wTxt:{
        color: colours.white
    }, 
    eventH1:{
        fontSize: 14,
        textTransform: 'capitalize',
        color: colours.darkPurple
    },
    eventH2:{
        fontSize: 12,
        textTransform: 'capitalize',
        textAlign: 'center',
        color: colours.lightPurple1
    },
    eventH3:{
        fontSize: 10,
        color: colours.purple,
        textTransform: 'capitalize',
    },    
    sectioOne:{
        marginVertical: 20,
        justifyContent: 'center',
        alignItems: 'center'
    },
    sectioTwo:{
        marginVertical: 20,
        justifyContent: 'center',
        alignItems: 'center'
    },
    bline:{
        borderColor: colours.gray7,
        borderStyle: 'dotted',
        borderBottomWidth:1,
    },
    marginX:{
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 15,
    },
    eImage:{
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        width: '100%',
        height: 200
    }  
})

export default styles;