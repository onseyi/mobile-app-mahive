import React,  { useState }  from 'react'
import { 
    StyleSheet, 
    View, 
    TextInput, 
    Image,
    TouchableOpacity,
    FlatList, 
    TouchableWithoutFeedback, 
    Keyboard,
    Dimensions, 
    Pressable 
} from 'react-native'
// import { Image } from 'react-native-expo-image-cache';
import { eventban } from '../api/listings';
import { colours, icons } from '../constants';
import { AntDesign } from '@expo/vector-icons';
import TextBold from '../constants/TextBold';
import TextSemibold from '../constants/TextSemibold';

const { width, height } = Dimensions.get("window");

const SearchBar = () => {
    const [input, setInput] = useState();
    const [data, setData] = useState();

    const onChangeText = async (text) => {
        setInput(text)

        if (text.length === 0) return setData([])

        if (text.length > 2){
            let endpoint = `https://4746-105-112-183-19.eu.ngrok.io/api/search-event/${text}`;
            const res =await fetch(endpoint);

            if(res){
                const data = await res.json();
                if(data.length > 0) setData(data)
                console.log(data)
            }
        }
    }

    return (
        <TouchableWithoutFeedback onPress={ () => Keyboard.dismiss() }>

            <View style={styles.centeredView}>
                <View style={styles.searchBarContain}>

                        {/* --------- Search Input --------- */}
                        <View style={styles.searchBarCover} >
                                    <Image 
                                        source={icons.search}
                                        style={styles.sbarIcon}
                                    />
                                    <TextInput 
                                        style={styles.mleft}
                                        placeholderTextColor={colours.gray1}
                                        placeholder = 'Search for event'
                                        value={input}
                                        onChangeText = {onChangeText}
                                    />                       
                        </View>

                        {/* --------- Filter Icon --------- */}
                        <Pressable
                            style={styles.filterCover}
                            onPress={() => setModalVisible(true)}
                        >
                                    <Image 
                                        source={icons.filter}
                                        style={styles.filterSz}
                                    />
                        </Pressable>

                </View>


                        <FlatList 
                            data={data}
                            keyExtractor = {item => item.id}
                            showsVerticalScrollIndicator = {false}
                            renderItem={({item}) => {
                                return (
                                    <Pressable style={styles.eCover}>
                                        <View>
                                            <Image 
                                                source={{ uri: eventban + '/' + item.event_image }}
                                                style={styles.ePix}
                                            />
                                        </View>
                                        <View style={styles.txtW}>
                                            <TextBold style={styles.eventH2}>{item.event_name}</TextBold>
                                            <TextSemibold style={styles.eventH3}>{item.venue_name}</TextSemibold>
                                        </View>
                                    </Pressable>
                                )
                            }}  
                        />

            </View>

        </TouchableWithoutFeedback>
    )
}



const styles = StyleSheet.create({
    searchBarContain: {
        flexDirection: 'row',
        // width: '85%',
        marginTop: 52,
        marginHorizontal: 20,
    },
    searchBarCover:{
        flexDirection: 'row',
        width: '85%',
        // width: '100%',
        height: 50,
        paddingHorizontal: 20,
        borderRadius: 10,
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
    filterCover:{
        width: '15%',
        height: 50,
        backgroundColor: colours.lightPurple,
        borderRadius: 10,
        marginLeft: 10,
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
        height: height * 0.55,
        backgroundColor: "#fff",
        borderTopRightRadius:20,
        borderTopLeftRadius:20,
        padding: 35,
        justifyContent: "center",
    },
    button: {
        position: 'absolute',
        top: 20,
        right: 20,
        width: 45,
        height: 45,
        padding: 10,

    },
    textStyle: {
        color: "white",
        fontWeight: "bold",
        textAlign: "center"
    },
    modalText: {
        marginBottom: 15,
        textAlign: "center"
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
    fontColor:{
        color: 'white',
        fontSize: 16
    },
    modalTitle:{
        fontSize: 18,
        color: colours.darkPurple
    },
    modalFont:{
        fontSize: 16,
        color: colours.darkPurple,
        marginTop: 20
    },
    radioCover:{
        flexDirection: 'row',
        alignItems: 'center'
    },
    dropdownCover:{
        marginVertical: 20
    },    
    dropdownSty:{
        backgroundColor: colours.lightPurple,
        color: colours.purple,
        borderColor: colours.gray
    },
    dropdownBtn:{
        marginVertical: 10,
        color: colours.gray1,
        backgroundColor: colours.gray4,
        borderRadius: 2,
        width: '100%',
        borderWidth: 1,
        borderColor: colours.gray3
    },
    filterSz:{
        width: 20,
        height: 20,
        tintColor: colours.purple,
    },

    eCover:{
        flexDirection: 'row',
        // justifyContent: 'center',
        // width: '100%',
        maxWidth: '100%',
        width: 370,
        // marginHorizontal: 10,
        padding: 5,
        alignItems: 'center',
        marginVertical: 10,
        borderRadius: 10        
    },
    ePix:{
        width: 40,
        height: 40,
        borderRadius: 5,
        marginRight: 20
    },    
    eventH2:{
        fontSize: 12,
        textTransform: 'capitalize',
        color: colours.darkPurple
    },
    eventH3:{
        fontSize: 10,
        color: colours.lightPurple1,
        textTransform: 'capitalize',
    }, 
    txtW:{width: '80%'},
})

export default SearchBar