import React, {useEffect, useState, useContext, useRef} from 'react'
import { StatusBar } from 'expo-status-bar';
import { View, FlatList, TouchableOpacity } from 'react-native'
import ActivityIndicator from '../../components/ActivityIndicator';
import { Image } from 'react-native-expo-image-cache'
import { colours } from '../../constants';
import { MaterialIcons, FontAwesome } from '@expo/vector-icons';
import { bookmarkEvent, eventban, userban } from '../../api/listings';
import AuthContext from '../../auth/context';
import TextSemibold from '../../constants/TextSemibold';
import TextBold from '../../constants/TextBold';
import styles from './styles';
import axios from 'axios'

const Bookmark = ({navigation}) => {
    const { user, setUser } = useContext(AuthContext);
    const [beventData, setBevent] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const mountedRef = useRef(true);

    useEffect(() => {
        setIsLoading(true)
        axios.get(bookmarkEvent + user?.user?.user_id)
        .then((response) => {
            if (!mountedRef.current) return null
            setBevent(response.data)
            setIsLoading(false)
        })
        .catch((error) => { 
            if (!mountedRef.current) return null
            console.log(error)  
        });
        return () => {
            mountedRef.current = false
        }  
    }, []);

    const renderLoader = () => {
        return (
            isLoading ?
            <View style={styles.sLoader}>
                  <ActivityIndicator visible={true} />
            </View> : null
        )
    }

    return (
        <View>
            <View style={styles.pHeader}>  
                <View style={styles.headerSec}>
                    <TouchableOpacity onPress={() => navigation.goBack()}  >
                        <MaterialIcons name="keyboard-arrow-left" size={28} color='white'/>
                    </TouchableOpacity>

                    <TextSemibold  style={styles.wTxt}>
                        Bookmark
                    </TextSemibold>

                    <Image 
                    uri={userban + '/' + user?.user?.user_image}
                    style={styles.usrSz}
                    />

                </View>
            </View>

            <View style={styles.subTitle}>
                <TextSemibold  style={styles.sTxt}>
                    Bookmark Events
                </TextSemibold>

                <FontAwesome name="bookmark-o" size={22} color={colours.purple} />
            </View>


            <View style={styles.bmarkContain}>
                    <FlatList
                        data = {beventData}
                        listKey="bookmark"
                        keyExtractor={item => item.id}
                        showsVerticalScrollIndicator = {false}  
                        renderItem={({item}) => {
                            return (
                                <TouchableOpacity 
                                style={styles.eCover}
                                onPress={ () => navigation.navigate ('EventDetails', {eventdetail: item.event}) }
                                >
                                    <View>
                                        <Image 
                                            uri = {eventban + '/' + item.event_image}
                                            style={styles.ePix}
                                        />
                                    </View>
                                    <View style={styles.txtW}>
                                        <TextBold style={styles.eventH2}>
                                            {item.event_name}
                                        </TextBold>
                                        <TextSemibold style={styles.eventH3}>
                                            {item.venue_name}
                                        </TextSemibold>
                                    </View>
                                </TouchableOpacity>
                            )
                        }}
                        ListFooterComponent = {renderLoader}
                        ItemSeparatorComponent={ () => 
                            <View style={styles.mH}>
                                <View style={styles.line} />
                            </View> 
                        }
                    />


            </View>

        <StatusBar style="auto" />  
        </View>
    )
}

export default Bookmark