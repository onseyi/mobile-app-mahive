import React, { useState, useEffect }  from 'react'
import { StyleSheet, View, Image, TextInput, Modal, Dimensions, Pressable, FlatList } from 'react-native'
import { colours, icons } from '../constants';
import { AntDesign } from '@expo/vector-icons';
import { moreEvent } from '../api/listings';
import TextBold from '../constants/TextBold';
import TextSemibold from '../constants/TextSemibold';

const { width, height } = Dimensions.get("window");

const SearchBar = () => {
    const [modalVisible, setModalVisible] = useState(false);
    const [filterdData, setfilterdData] = useState([]);
    const [masterData, setmasterData] = useState([]);
    const [search, setsearch] = useState('');

    useEffect(() => {
        fetchPosts();
    
      return () => {
        
      }
    }, [])
    

    const fetchPosts = () => {
        const apiURL = moreEvent;
        fetch(apiURL)
        .then((response) => response.json())
        .then((responseJson) => {
            setfilterdData(responseJson);
            setmasterData(responseJson);
        }).catch((error) =>{
            console.error(error)
        })
    }


    const searchFilter = (text) => {
        if (text) {
            const newData = masterData.filter((item) => {
                const itemData = item.event_name ? item.event_name.toUpperCase() : ''.toUpperCase() ;
                const textData = text.toUpperCase() ;
                return itemData.indexOf(textData) > -1;
            })
            setfilterdData(newData);
            setsearch(text);
        } else {
            setfilterdData(masterData);
            setsearch(text);
        }
    }

    const ItemView = ({item}) => {
        return(
            <View>
                <TextBold style={styles.eventH2}>{item.event_name}</TextBold>
                <TextSemibold style={styles.eventH3}>{item.venue_name}</TextSemibold>
            </View>
        )
    }
    

    const ItemSeparatorView = () => {
        return (
            <View style={styles.separator} />
        )
    }

    return (
        <View style={styles.centeredView}>
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => {
                Alert.alert('Modal has been closed.');
                setModalVisible(!modalVisible);
                }}
            >
                <View style={styles.centeredView}>
                    <View style={styles.modalView}>
                        <TextBold style={[styles.modalTitle , styles.mb]}>
                                Filter Search
                        </TextBold>

                        <TextSemibold style={styles.modalFont}>
                                Search
                        </TextSemibold>



                        <Pressable
                            style={styles.button}
                            onPress={() => setModalVisible(!modalVisible)}
                        >
                                <View style={styles.close}>
                                    <AntDesign name="closecircleo" size={24} color={colours.purple} />
                                </View>
                        </Pressable>




                        {/* --------- Search Input --------- */}
                        <View style={styles.searchBarCover1} >
                            <Image 
                                source={icons.search}
                                style={styles.sbarIcon}
                            />
                            <TextInput 
                                style={styles.mleft}
                                placeholderTextColor={colours.gray1}
                                value={search}
                                placeholder = 'Search for event'
                                onChangeText={(text) => searchFilter(text)}
                            />                       
                        </View>



                        <FlatList
                            data={filterdData}
                            keyExtractor = {item => item.id}
                            ItemSeparatorComponent = {ItemSeparatorView}
                            renderItem = {ItemView}
                        />

                    </View>
                </View>

            </Modal>






            <View style={styles.searchBarContain}>
                {/* --------- Search Input --------- */}
                <Pressable 
                    onPress={() => setModalVisible(true)}
                    style={styles.searchBarCover}
                >
                    <Image 
                        source={icons.search}
                        style={styles.sbarIcon}
                    />
                    <TextInput 
                        editable={false}
                        style={styles.mleft}
                        placeholderTextColor={colours.gray1}
                        placeholder = 'Search for event'
                    />                       
                </Pressable>

            </View>
        </View>
    )
}

export default SearchBar

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: "flex-end",
        alignItems: "center",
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
    modalView: {
        width: width,
        height: height,
        backgroundColor: colours.white,
        borderTopRightRadius:20,
        borderTopLeftRadius:20,
        padding: 35,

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
        color: colours.darkPurple
    },
    modalFont:{
        fontSize: 16,
        color: colours.darkPurple,
        marginTop: 20
    },   
    mb:{
        marginBottom: 20
    },
    separator:{
        height:0.5,
        width: '100%',
        backgroundColor: colours.gray10
    }
})