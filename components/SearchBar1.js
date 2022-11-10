import React,  { useState }  from 'react'
import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity, Modal, Dimensions, Pressable } from 'react-native'

import { RadioButton } from 'react-native-paper';
import SelectDropdown from 'react-native-select-dropdown'

import { colours, icons } from '../constants';
import { AntDesign } from '@expo/vector-icons';

import TextBold from '../constants/TextBold';
import TextSemibold from '../constants/TextSemibold';

const { width, height } = Dimensions.get("window");

const SearchBar = () => {

    const [modalVisible, setModalVisible] = React.useState(false);

    const [checked, setChecked] = React.useState('first');

    const category = ["Arts And Theatre", "Carnivals and Humanitarian", "Exhibitions", "Music, Concerts and Live Band", "Business, Tech and Education", "Parties", "Sports and Outdoor"];
    const state = ["Abia", "Abuja", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "Gombe", "Imo", "Jigawa", "Kaduna", "kano", "Kastina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nassarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zanfara"];

    return (


    <View style={styles.centeredView}>
        <Modal
            animationType="fade"
            transparent={true}
            visible={modalVisible}  
            hasBackdrop={true} 
            backdropOpacity={0.2}
            backdropColor="black"     
            style={ styles.modal }   
            onRequestClose={() => {
                setModalVisible(!modalVisible);
            }}
        >
                {/* --------- Model View --------- */}
                <View style={styles.centeredView}>
                    <View style={styles.modelBackDrop}>
                        <View style={styles.modalView}>
                            <TextBold
                                style={styles.modalTitle}
                            >
                                Filter Search
                            </TextBold>

                            <TextSemibold
                                style={styles.modalFont}
                            >
                                I want event
                            </TextSemibold>



                            <View
                                style={styles.radioCover}
                            >
                                    <RadioButton
                                        value="first"
                                        color= {colours.purple}
                                        status={ checked === 'first' ? 'checked' : 'unchecked' }
                                        onPress={() => setChecked('first')}
                                    />
                                    <TextSemibold>Today</TextSemibold>
                                    
                                    <RadioButton
                                        value="second"
                                        color= {colours.purple}
                                        status={ checked === 'second' ? 'checked' : 'unchecked' }
                                        onPress={() => setChecked('second')}
                                    />
                                    <TextSemibold>Weekend</TextSemibold>

                                    <RadioButton
                                        value="thrid"
                                        color= {colours.purple}
                                        status={ checked === 'thrid' ? 'checked' : 'unchecked' }
                                        onPress={() => setChecked('thrid')}
                                    />
                                    <TextSemibold>This Month</TextSemibold>
                            </View>


                            <View
                                style={styles.dropdownCover}
                            >
                                <SelectDropdown
                                    data={category}
                                    defaultButtonText='Event Category'
                                    dropdownOverlayColor="transparent"
                                    dropdownStyle={styles.dropdownSty}
                                    buttonStyle={styles.dropdownBtn}
                                    onSelect={(selectedItem, index) => {
                                        console.log(selectedItem, index)
                                    }}
                                />    



                                <SelectDropdown
                                    data={state}
                                    defaultButtonText='Location'
                                    dropdownOverlayColor="transparent"
                                    dropdownStyle={styles.dropdownSty}
                                    buttonStyle={styles.dropdownBtn}
                                    onSelect={(selectedItem, index) => {
                                        console.log(selectedItem, index)
                                    }}
                                />                          
                            </View>

                            <View style={styles.mt3}>
                                <TouchableOpacity 
                                style={styles.submitBtn}
                                onPress={()=> navigation.navigate("Home")}
                                >
                                    <TextBold style={styles.fontColor}>Show Result</TextBold>
                                </TouchableOpacity>
                            </View>


                            <Pressable
                            style={styles.button}
                            onPress={() => setModalVisible(!modalVisible)}
                            >
                                <View style={styles.close}>
                                    <AntDesign name="closecircleo" size={24} color={colours.purple} />
                                </View>
                            </Pressable>


                        </View>
                    </View>
                </View>

        </Modal>


        <View 
            style={styles.searchBarContain}
        >
                {/* --------- Search Input --------- */}
                <View
                    style={styles.searchBarCover}
                >
                            <Image 
                                source={icons.search}
                                style={styles.sbarIcon}
                            />
                            <TextInput 
                                style={styles.mleft}
                                placeholderTextColor={colours.gray1}
                                placeholder = 'Search for event'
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
    </View>
    )
}



const styles = StyleSheet.create({
    searchBarContain: {
        flexDirection: 'row',
        marginTop: 52,
        marginHorizontal: 20
    },
    searchBarCover:{
        flexDirection: 'row',
        width: '85%',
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
    }
})

export default SearchBar