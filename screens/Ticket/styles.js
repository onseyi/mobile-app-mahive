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
    innerTicketCv:{
        paddingHorizontal: 20,
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius:10,
        width: 350, 
        height: 650
    },
    wTxt:{
        color: colours.white
    },
    ticketSec:{
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 35
    },
    ticketSec1:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
        marginBottom: 10,
    },
    ticketSec2:{
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        paddingHorizontal: 20 
    },
    TicBoxRight:{
        position: 'relative',
        right: 10,
        backgroundColor: colours.purple,
        borderBottomRightRadius: 30,
        borderTopRightRadius: 30,
        width: 20,
        height: 30
    },
    TicBoxLeft:{
        position: 'relative',
        left: 10,
        backgroundColor: colours.purple,
        borderBottomLeftRadius: 30,
        borderTopLeftRadius: 30,
        width: 20,
        height: 30
    },
    tline:{
        color: colours.lightPurple3
    },
    eventH1:{
        textAlign: 'center',
        fontSize: 14,
        textTransform: 'capitalize',
        color: colours.darkPurple
    },
    widH1:{width: 270},
    eventH2:{
        fontSize: 12,
        textTransform: 'capitalize',
        color: colours.lightPurple1
    },
    eventH2a:{
        fontSize: 12,
        textTransform: 'capitalize',
        color: colours.darkPurple
    },  
    eventH2b:{
        fontSize: 12,
        color: colours.darkPurple
    },  
    eventH3:{
        fontSize: 14,
        color: colours.purple,
        textTransform: 'capitalize',
    },   
    marginX:{
        textAlign: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 15,
    }
})

export default styles;