import React, { useState, useContext, useEffect } from 'react'
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, View, TouchableOpacity, FlatList, TextInput } from 'react-native'
import { Image } from 'react-native-expo-image-cache';
import styles from './styles';
import { userChat, ChatUser, userban } from '../../api/listings'
import { MaterialIcons, Ionicons, Feather } from '@expo/vector-icons';
import { colours } from '../../constants';
import TextSemibold from '../../constants/TextSemibold';
import TextBold from '../../constants/TextBold';
import AuthContext from '../../auth/context';
import axios from 'axios'

function convertMonth(edate) {
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const d = new Date(edate);
    return monthNames[d.getUTCMonth()];
}

function convertDate(edate) {
    const d = new Date(edate);
    const day = d.getUTCDate() + 1;
    return day;
}

const ChatBox = ({ navigation, route }) => {
    const { user } = useContext(AuthContext);
    const { idevent } = route.params;
    const [chatData, setChat] = useState([]);

    const [user_id, setUserid] = useState('');
    const [name, setUsername] = useState('');
    const [event_id, setEventid] = useState('');
    const [user_image, setUserimage] = useState('');
    const [user_message, setMessage] = useState('');

    const handleChat = () => {
        chatData.push({
            id: Math.floor(Math.random()*70000) + 10000,
            user_id: Math.floor(Math.random()*90000) + 10000,
            name: name || user?.user?.name,
            event_id: event_id || idevent.event_id,
            user_image: user_image || user?.user?.user_image,
            user_message: user_message,
            created_at: new Date()
        })
        setChat([...chatData])
        setMessage('')
        axios.post(userChat, {
            user_id: user_id || user?.user?.user_id,
            name: name || user?.user?.name,
            event_id: event_id || idevent.event_id,
            user_image: user_image || user?.user?.user_image,
            user_message: user_message,
        })
            .then(response => {
                console.log(response.data);
            })
            .catch(error => {
                console.log(error)
            });
    }

    const getchatData = async () => {
        await axios.get(ChatUser + idevent.event_id)
            .then((response) => {
                setChat(response.data)
            })
            .catch(error => {
                console.log(error)
            });
    }

    useEffect(() => {
        getchatData();
    }, []);





    function renderMessageBox() {
        return (
            <View style={styles.chatBody} >
                <View style={styles.mainCover}>
                    <View style={styles.chatCover}>

                        <Image
                            uri={userban + '/' + user?.user?.user_image}
                            style={styles.usrSz}
                        />

                        <View style={styles.w65}>
                            <TextInput
                                style={styles.hiddenText}
                                onChangeText={text => setUserid(text)}
                                placeholder="userid"
                                defaultValue={user?.user?.user_id}
                            />
                            <TextInput
                                style={styles.hiddenText}
                                onChangeText={text => setUsername(text)}
                                placeholder="username"
                                defaultValue={user?.user?.name}
                            />
                            <TextInput
                                style={styles.hiddenText}
                                onChangeText={text => setEventid(text)}
                                placeholder="eventid"
                                defaultValue={idevent.event_id}
                            />
                            <TextInput
                                style={styles.hiddenText}
                                onChangeText={text => setUserimage(text)}
                                placeholder="userimage"
                                defaultValue={user?.user?.user_image}
                            />
                            <TextInput
                                style={styles.mBox}
                                multiline={true}
                                autoCapitalize='none'
                                onChangeText={text => setMessage(text)}
                                placeholderTextColor={colours.gray1}
                                placeholder='Join Chat'
                                value={user_message}
                            />
                        </View>

                        <TouchableOpacity
                            onPress={handleChat}
                            style={styles.submitBtn}
                            disabled={!user_message}
                        >
                            <Feather name="send" size={18} color={colours.white} />
                        </TouchableOpacity>

                    </View>
                </View>
            </View>
        )
    }



    return (
        <View style={styles.container}>

            <View>
                <View style={styles.headList} >

                    <View style={styles.mainCover}>
                        <View style={styles.headInner}>

                            <TouchableOpacity
                                onPress={() => navigation.goBack()}
                                style={styles.w10}
                            >
                                <MaterialIcons name="keyboard-arrow-left" size={28} color={colours.darkPurple} />
                            </TouchableOpacity>


                            <View style={styles.w80} >
                                <TextBold style={styles.headTxt} >
                                    Chat
                                </TextBold>
                            </View>

                            <View style={styles.w10} ></View>

                        </View>
                    </View>
                </View>

                <View style={styles.subTitle}>
                    <View style={styles.innerTitle}>
                        <View style={styles.mainCover}>
                            <TextBold style={styles.eventH0}>
                                {idevent.event_name}
                            </TextBold>
                            <TextSemibold style={styles.eventH2a}>
                                {idevent.venue_name}
                            </TextSemibold>
                        </View>

                        <Ionicons name="chatbox-outline" size={32} color={colours.purple} />
                    </View>
                </View>
            </View>

            <FlatList
                data={chatData}
                listKey="chat-user"
                keyExtractor={item => item.id}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => {
                    return (
                        <View style={styles.mainCover}>
                            <View style={styles.chatCover}>
                                <Image
                                    uri={userban + '/' + item.user_image}
                                    style={styles.usrSz}
                                />

                                <View style={styles.w70} >
                                    <TextBold style={styles.eventH1}>
                                        {item.name}
                                    </TextBold>
                                    <TextSemibold style={styles.eventH3}>
                                        {item.user_message}
                                    </TextSemibold>
                                </View>

                                <View>
                                    <TextSemibold style={styles.eventH2}>
                                        {convertDate(item.created_at)} {convertMonth(item.created_at)}
                                    </TextSemibold>
                                </View>
                            </View>
                            <View style={styles.dline}></View>
                        </View>
                    )
                }}
                ListFooterComponent={
                    <View style={{ marginTop: 40,}} />
                }
            />

            {/* ------ Message Box------ */}
            {renderMessageBox()}

            <StatusBar style="auto" />
        </View>
    )
}

export default ChatBox