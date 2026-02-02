import React, {useState, useEffect} from 'react'
import { StatusBar } from 'expo-status-bar';
import {Text, View, FlatList, TouchableOpacity, useWindowDimensions, Image, Pressable, TextInput } from 'react-native'
import styles from './styles';
import { TabBar, TabView, SceneMap, TabBarItem } from 'react-native-tab-view'
import { eventList, venueList } from '../../constants/dummyData';
import { colours, icons } from '../../constants';
import  { artistLink, artistban, venueLink, venueban }  from '../../api/listings'
import { CardDetail} from '../../ecard'
import { MaterialIcons } from '@expo/vector-icons'; 
import { useFonts } from 'expo-font';
import TextRegular from '../../constants/TextRegular';
import TextSemibold from '../../constants/TextSemibold';
import TextBold from '../../constants/TextBold';
import axios from 'axios'

const Events = ( {navigation} ) => { 

    const FirstRoute = () => (
        <View style={styles.labelHeader} >

            <View
                style={styles.innerHeader}
            >
                    <View>
                        <TextBold
                            style={styles.labelText}
                        >
                            Find Event Near you
                        </TextBold>
                        <TextRegular
                            style={styles.labelSub}                
                        >
                            Check upcoming events
                        </TextRegular>
                    </View>

                    <View>
                        <Image 
                            source={icons.eventn}
                            style={styles.labelIcon}
                        />
                    </View>
                
            </View>

            
            <View
                style={styles.listCover}
            >
                <FlatList 
                    data = {eventList}
                    listKey="event-list"
                    keyExtractor={item => item.id}
                    showsVerticalScrollIndicator = {false}  
                    renderItem={({item}) => {
                        return (
                            <TouchableOpacity
                                onPress={() => navigation.navigate("EventList", {eventlist: item})}
                            >
                                <View
                                    style={styles.listInner}                           
                                >
                                    {/* --------- Event Category --------- */}
                                    <TextSemibold>
                                        { item.event_category }  
                                    </TextSemibold>

                                    <MaterialIcons name="keyboard-arrow-right" size={26} color={colours.gray5} />
                                </View>
                            </TouchableOpacity>
                        )
                    }}
                />
            </View>
            <View style={styles.space}></View>

        </View>
    );
    

    const SecondRoute = () => (
        <View style={styles.labelHeader} >

            <View
                style={styles.innerHeader}
            >
                    <View>
                        <TextBold
                            style={styles.labelText}
                        >
                            Find Event by Venues
                        </TextBold>
                        <TextRegular
                            style={styles.labelSub}                
                        >
                            Check upcoming events
                        </TextRegular>
                    </View>

                    <View>
                        <Image 
                            source={icons.location}
                            style={styles.labelIcon}
                        />
                    </View>
                
            </View>


            <View
                style={styles.listCover}
            >
                <FlatList 
                    data = {venueData}
                    listKey="venue-list"
                    keyExtractor={item => item.id}
                    showsVerticalScrollIndicator = {false}  
                    renderItem={({item}) => {
                        return (
                            <TouchableOpacity
                                onPress={ () => navigation.navigate ('VenueDetails', {venuedetail: item}) }
                            >
                                <CardDetail 
                                    host= {venueban}
                                    eimage={item.venue_image}
                                    title={item.venue_name}
                                    subtitle={truncate(item.venue_address, 35)}
                                />
                            </TouchableOpacity>
                        )
                    }}
                    ListFooterComponent = {
                        <View>
                                <TouchableOpacity
                                    onPress={()=> navigation.navigate("VenueList")}
                                    style={styles.tabLink}
                                >
                                    <TextSemibold
                                        style={{
                                            color: colours.purple
                                        }}
                                    >
                                        More Venue
                                    </TextSemibold>

                                    <MaterialIcons name="keyboard-arrow-right" size={26} color={colours.purple} />
                                </TouchableOpacity>

                            <View style={styles.space}></View>
                        </View>
                    }
                />
            </View>

            <View style={styles.space}></View>
        </View>
    );
    

    const ThirdRoute = () => (
        <View style={styles.labelHeader} >

            <View
                style={styles.innerHeader}
            >
                    <View>
                        <TextBold
                            style={styles.labelText}
                        >
                            Find Event by Artists
                        </TextBold>
                        <TextRegular
                            style={styles.labelSub}                
                        >
                            Check upcoming events
                        </TextRegular>
                    </View>

                    <View>
                        <Image 
                            source={icons.user1}
                            style={styles.labelIcon}
                        />
                    </View>
                
            </View>


            <View
                style={styles.listCover}
            >
                <FlatList 
                    data = {artistData}
                    listKey="artist-data"
                    keyExtractor={item => item.id}
                    showsVerticalScrollIndicator = {false}  
                    renderItem={({item}) => {
                        return (
                            <TouchableOpacity
                                onPress={() => navigation.navigate ('ArtistDetails', {artistdetail: item})}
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
                    ListFooterComponent = {
                        <View>
                                <TouchableOpacity
                                    onPress={()=> navigation.navigate("ArtistList")}
                                    style={styles.tabLink}
                                >
                                    <TextSemibold
                                        style={{
                                            color: colours.purple
                                        }}
                                    >
                                        More Artist
                                    </TextSemibold>

                                    <MaterialIcons name="keyboard-arrow-right" size={26} color={colours.purple} />
                                </TouchableOpacity>

                            <View style={styles.space}></View>
                        </View>
                    }
                />

            </View>

            
            
        </View>
    );
    


    const renderScene = SceneMap({
        first: FirstRoute,
        second: SecondRoute,
        third: ThirdRoute,
    });

    const layout = useWindowDimensions();
    
    const [index, setIndex] = useState(0);
    const [routes] = useState([
      { key: 'first', title: 'Events' },
      { key: 'second', title: 'Venues' },
      { key: 'third', title: 'Artists' },
    ]);

    const truncate = (str, n) => {
        return str?.length > n ? str.substr(0, n - 1) + "..." : str;
    };
    const [venueData, setVenue] = useState([]);
    const [artistData, setArtist] = useState([]);

    useEffect(() => {
        axios.all([
            axios.get(venueLink),
            axios.get(artistLink)
        ])
        .then(responseArr => {
            setVenue(responseArr[0].data);
            setArtist(responseArr[1].data);
       })
        .catch(error => { console.log(error) });
    }, []);

    const [loaded] = useFonts({
        Montserrat: require('../../assets/fonts/Montserrat-SemiBold.ttf'),
    });
    
    if (!loaded) {
        return null;
    } 

    return (
        <View style={styles.container}>

            <View style={styles.searchBarContain}>
                {/* --------- Search Input --------- */}
                <Pressable 
                    onPress={ () => navigation.navigate ('SearchItem') }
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
                        renderTabBarItem={(itemProps) => {
                            const { key, ...rest } = itemProps; // Extract key
                            return <TabBarItem key={key} {...rest} />; // Pass key directly
                        }}
                    />} 
                />
            </View>

            <StatusBar style="auto" />   
        </View>
    )
}

export default Events


