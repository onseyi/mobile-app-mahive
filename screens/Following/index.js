import React, {useState, useEffect, useContext, useRef} from 'react'
import { StatusBar } from 'expo-status-bar';
import {Text, View, FlatList, TouchableOpacity, useWindowDimensions, Image, TextInput} from 'react-native'
import ActivityIndicator from '../../components/ActivityIndicator';
import styles from './styles';
import { colours, images } from '../../constants';
import { MaterialIcons } from '@expo/vector-icons';
import  { followedVenue, venueban, followedArtist, artistban, userban }  from '../../api/listings'
import { CardDetail } from '../../ecard'
import AuthContext from '../../auth/context';
import { TabBar, TabView, SceneMap } from 'react-native-tab-view'
import { useFonts } from 'expo-font';
import TextSemibold from '../../constants/TextSemibold';
import axios from 'axios'

const Following = ({navigation}) => {
    
    const FirstRoute = () => (
        <View style={styles.labelHeader}>
            <View style={styles.mainCover}>

                <TextInput 
                    style={styles.searchTxt}
                    placeholderTextColor={colours.gray8a}
                    value={search}
                    placeholder = 'Search venue'
                    onChangeText={(text) => searchFilter(text)}
                />  

                <FlatList 
                    data = {filterdVenue}
                    listKey="load-follow-venue"  
                    keyExtractor={item => item.id}
                    renderItem={({item}) => {
                        return (
                            <TouchableOpacity
                                onPress={ () => navigation.navigate ('VenueDetails', {venuedetail: item}) }
                            >
                                <CardDetail 
                                    host= {venueban}
                                    eimage={item.venue_image}
                                    title={item.venue_name}
                                    subtitle={item.venue_address}
                                />
                            </TouchableOpacity>
                        )
                    }}
                    ListFooterComponent = {renderLoader}
                />   

            </View>
        </View>
    )

    const SecondRoute = () => (
        <View style={styles.labelHeader}>
            <View style={styles.mainCover}>

                <TextInput 
                    style={styles.searchTxt}
                    placeholderTextColor={colours.gray8a}
                    value={searchA}
                    placeholder = 'Search artist'
                    onChangeText={(txt) => searchFilterA(txt)}
                />  

                <FlatList 
                    data = {filterdArtist}
                    listKey="load-follow-artist" 
                    keyExtractor={item => item.id}
                    renderItem={({item}) => {
                        return (
                            <TouchableOpacity
                                onPress={ () => navigation.navigate ('ArtistDetails', {artistdetail: item}) }
                            >
                                <CardDetail 
                                    host= {artistban}
                                    eimage={item.artist_image}
                                    title={item.artist_name}
                                    subtitle={item.artist_category}
                                />
                            </TouchableOpacity>
                        )
                    }}
                    ListFooterComponent = {renderLoader}
                />   

            </View>
        </View>
    )


    const renderScene = SceneMap({
        first: FirstRoute,
        second: SecondRoute
    });

    const layout = useWindowDimensions();

    const { user, setUser } = useContext(AuthContext);
    const [isLoading, setIsLoading] = useState(false);
    const [filterdVenue, setfilterdVenue] = useState([]);
    const [masterData, setmasterData] = useState([]);
    const [search, setsearch] = useState('');
    const [filterdArtist, setfilterdArtist] = useState([]);
    const [masterDataA, setmasterDataA] = useState([]);
    const [searchA, setsearchA] = useState('');

    const mountedRef = useRef(true)
    const [index, setIndex] = useState(0);
    const [routes] = useState([
      { key: 'first', title: 'Venues' },
      { key: 'second', title: 'Artists' },
    ]);



    useEffect(() => {
        setIsLoading(true);
        axios.all([
            axios.get(followedVenue + user?.user?.user_id),
            axios.get(followedArtist + user?.user?.user_id),
           ])
           .then(responseArr => {
                if (!mountedRef.current) return null
                setfilterdVenue(responseArr[0].data);
                setmasterData(responseArr[0].data);
                setfilterdArtist(responseArr[1].data);
                setmasterDataA(responseArr[1].data);
                setIsLoading(false);
           })
           .catch(error => { 
                if (!mountedRef.current) return null
                console.log(error.responseArr) 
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

     const searchFilter = (text) => {
        if (text) {
            const newData = masterData.filter((item) => {
                const itemData = item.venue_name ? item.venue_name.toUpperCase() : ''.toUpperCase() ;
                const textData = text.toUpperCase() ;
                return itemData.indexOf(textData) > -1;
            })
            setfilterdVenue(newData);
            setsearch(text);
        } else {
            setfilterdVenue(masterData);
            setsearch(text);
        }
    }

    const searchFilterA = (txt) => {
        if (txt) {
            const newDataA = masterDataA.filter((item) => {
                const itemDataA = item.artist_name ? item.artist_name.toUpperCase() : ''.toUpperCase() ;
                const textDataA = txt.toUpperCase() ;
                return itemDataA.indexOf(textDataA) > -1;
            })
            setfilterdArtist(newDataA);
            setsearchA(txt);
        } else {
            setfilterdArtist(masterDataA);
            setsearchA(txt);
        }
    }


    

    const [loaded] = useFonts({
        Montserrat: require('../../assets/fonts/Montserrat-SemiBold.ttf'),
    });

    if (!loaded) {
        return null;
    } 

    return (
        <View style={styles.container}>

            <View style={styles.pHeader}>  
                <View style={styles.headerSec}>
                    <TouchableOpacity onPress={() => navigation.goBack()}  >
                        <MaterialIcons name="keyboard-arrow-left" size={28} color='white'/>
                    </TouchableOpacity>

                    <TextSemibold  style={styles.wTxt}>
                        Following
                    </TextSemibold>

                    <Image 
                    source={{ uri: userban + '/' + user?.user?.user_image }} 
                    style={styles.usrSz}
                    />

                </View>
            </View>

            <View style={styles.section2}>
                <TabView
                    navigationState={{ index, routes }}
                    renderScene={renderScene}
                    onIndexChange={setIndex}
                    initialLayout={{ width: layout.width }}
                    renderTabBar={props => 
                    <TabBar 
                        {...props} 
                        style={{
                            borderColor: colours.gray0,
                            borderTopWidth: 1,
                            backgroundColor: colours.white,                       
                        }}
                        indicatorStyle={{ backgroundColor: colours.purple }}
                        renderLabel={({ route, focused }) => (
                            <Text style={[focused ? styles.activeTabTextColor : styles.tabTextColor]}>
                              {route.title}
                            </Text>
                        )}
                    />} 
                />
            </View>

            <StatusBar style="auto" />  
        </View>
    )
}

export default Following