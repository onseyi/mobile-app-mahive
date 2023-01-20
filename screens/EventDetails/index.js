import React, {useRef, useState, useEffect, useContext} from 'react'
import { StatusBar } from 'expo-status-bar';
import {View, TouchableOpacity, Pressable, FlatList, Image, TextInput, Animated, Platform, Linking, Modal, ActivityIndicator } from 'react-native'
import styles from './styles';
import MapView from 'react-native-maps'
import { MaterialIcons, Feather, EvilIcons, Ionicons, FontAwesome5, FontAwesome, AntDesign  } from '@expo/vector-icons';
import { CardProfile } from '../../ecard'
import { colours, icons } from '../../constants';
import  { findArtistByEvent, similarEvent, eventban, userAttend, userAttendee, addBookmark, userBookmark, ChatUser, loadVenueID, regForEvent, getEventTicket, numTicketSoldE, eventViewCount }  from '../../api/listings'
import TextRegular from '../../constants/TextRegular';
import TextSemibold from '../../constants/TextSemibold';
import TextBold from '../../constants/TextBold';
import { EventCard, Viewers, MoreDate, ErrorMessage } from '../../components'
import AuthContext from '../../auth/context';
import {Formik} from 'formik';
import * as Yup from 'yup';
import axios from 'axios'


//Link to map
function openMap(latitude, longitude) {
    const daddr = `${latitude},${longitude}`;
    const company = Platform.OS === "ios" ? "apple" : "google";
    Linking.openURL(`http://maps.${company}.com/maps?daddr=${daddr}`);
}

const truncate = (str, n) => {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
};


const validationSchema = Yup.object().shape({
    first_name: Yup.string().required().min(4).label("First Name"),
    last_name: Yup.string().required().min(4).label("Last Name"),
    email: Yup.string().required().email().label("Email address"),
  });

const EventDetails = ( {navigation, route} ) => {
    const { user } = useContext(AuthContext);
    const [error, setError] = useState(false)
    const { eventdetail } = route.params;
    const [showBookmark, setShowBookmark] = useState(false);
    const [artistData, setArtist] = useState([]);
    const [similarData, setSimilar] = useState([]);
    const [attendeeData, setAttendee] = useState([]);
    const [markData, setAddmark] = useState([]);
    const [chatData, setChat] = useState([]);
    const [venData, setVen] = useState([]);
    const [ticketList, setTicketlist] = useState([]);
    const [soldEventTicket, setSoldEventTicket] = useState([]);
    const [eventViewer, setEventViewer] = useState([]);

    const [btname, setBtname] = useState("Attend");
    const [user_id, setUserid] = useState('');
    const [name, setUsername] = useState('');
    const [event_id, setEventid] = useState('');
    const [user_image, setUserimage] = useState('');

    const [event_name, setEventname] = useState('');
    const [venue_name, setVenuename] = useState('');
    const [event_image, setEventimage] = useState('');

    const [modalVisible, setModalVisible] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [sucMessage, setSucMessage] = useState('');
    const [redMessage, setRedMessage] = useState('');
    const [mStatus, setMstatus] = useState('');

    const mountedRef = useRef(true);

    const sumTotal = ticketList.reduce((acc, next) => {
        return acc + parseInt(next.ticket_sold, 10)
    }, 0)

    useEffect(() => {
        axios.all([
            axios.get(findArtistByEvent + eventdetail.event_id),
            axios.get(similarEvent + eventdetail.event_category),
            axios.get(userAttendee + user?.user?.user_id +'/'+ eventdetail.event_id),
            axios.get(userBookmark + user?.user?.user_id +'/'+ eventdetail.event_id),
            axios.get(ChatUser + eventdetail.event_id),
            axios.get(loadVenueID + eventdetail.venue_id),
            axios.get(getEventTicket + eventdetail.event_id),
            axios.get(numTicketSoldE + eventdetail.event_id),
            axios.get(eventViewCount + eventdetail.event_id),
           ])
           .then(responseArr => {
                if (!mountedRef.current) return null
                setArtist(responseArr[0].data);
                setSimilar(responseArr[1].data);
                setAttendee(responseArr[2].data);
                setAddmark(responseArr[3].data);
                setChat(responseArr[4].data);
                setVen(responseArr[5].data);
                setTicketlist(responseArr[6].data);
                setSoldEventTicket(responseArr[7].data);
                setEventViewer(responseArr[8].data);
           })
           .catch(error => { 
                if (!mountedRef.current) return null
                console.log(error.responseArr) 
            });
            return () => {
                mountedRef.current = false
            }
     }, []);    


    //--- add event attendee ----
    const pressHandle = () => {
        setBtname("Attending")

        axios.post(userAttend, {
            user_id: user_id || user?.user?.user_id,
            name: name || user?.user?.name,
            event_id: event_id || eventdetail.event_id,
            user_image: user_image || user?.user?.user_image
        })
        .then(response => {
          console.log(response.data);
        })
        .catch(error => { 
            console.log(error.response)
        });
    }


    //--- add ookmark Icon ---
    const handleBookmark = () => {
        setShowBookmark(!showBookmark)

        axios.post(addBookmark, {
            user_id: user_id || user?.user?.user_id,
            event_id: event_id || eventdetail.event_id,
            event_name: event_name || eventdetail?.event_name,
            venue_name: venue_name || eventdetail?.venue_name,
            event_image: event_image || eventdetail?.event_image
        })
        .then(response => {
          console.log(response.data);
        })
        .catch(error => { 
            console.log(error.response)
        });
    }


    const handleSubmit = async ({ first_name, last_name, email } ) => {
        await axios.post(regForEvent, 
            { 
                event_id: eventdetail.event_id,
                first_name,
                last_name, 
                email, 
            })
            .then((response) => { 
                setError(false);

                if (response.status === 201) {
                    setSucMessage("Your registration is successfull")
                }

                if (response.status === 200) {
                    setRedMessage("You have register already for this event.");
                }
                
                setMstatus(response.status)

                // console.log(response.data)
            })
            .catch(error => { 
                setError(true);
                console.log(error.response);
            }); 
    }



    const scrollY = useRef(new Animated.Value(0)).current;
    const HEADER_HEIGHT = Platform.OS === "android" ? 260 : 290; 

    function renderHeaderBar() {
        return(
            <View
            style={styles.mCover}
            >
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}   
                        style={styles.headIcon} 
                    >
                        <MaterialIcons name="keyboard-arrow-left" size={28} color='white'/>
                    </TouchableOpacity>
            </View>
        )
    }


    function renderEventCardHeader() {
        return(
            <View>
                
                {/* --------- add Bookmark --------- */}
                <View>
                                    <TextInput
                                        style={styles.hiddenText} 
                                        onChangeText={text => setUserid(text)}
                                        placeholder="userid"
                                        defaultValue={user?.user?.user_id}
                                    />
                                    <TextInput
                                        style={styles.hiddenText} 
                                        onChangeText={text => setEventid(text)}
                                        placeholder="eventid"
                                        defaultValue={eventdetail.event_id}
                                    />
                                    <TextInput
                                        style={styles.hiddenText} 
                                        onChangeText={text => setEventname(text)}
                                        placeholder="event name"
                                        defaultValue={eventdetail.event_name}
                                    />
                                    <TextInput
                                        style={styles.hiddenText} 
                                        onChangeText={text => setVenuename(text)}
                                        placeholder="venue name"
                                        defaultValue={eventdetail.venue_name}
                                    />
                                    <TextInput
                                        style={styles.hiddenText} 
                                        onChangeText={text => setEventimage(text)}
                                        placeholder="event image"
                                        defaultValue={eventdetail.event_image}
                                    />
                </View> 
                                
                <View style={styles.markCv}>
                    <FlatList 
                        data = {markData}
                        listKey="event-bookmark"  
                        keyExtractor={item => item.id}
                        ListFooterComponent = {
                            <View>  
                                { user?.user?.user_id ?  
                                <>
                                    {markData.length > 0 ? 
                                            <TouchableOpacity
                                                disabled={true}
                                                style={styles.headIcon} 
                                            >
                                                        <Image 
                                                            source={icons.bookmarkFilled}
                                                            resizeMode="cover"
                                                            style={styles.bkMark}                            
                                                        />
                                            </TouchableOpacity>
                                    :
                                            <TouchableOpacity
                                                disabled={showBookmark ? true : false}
                                                onPress={handleBookmark}
                                                style={styles.headIcon} 
                                            >
                                                        <Image 
                                                            source={showBookmark ? icons.bookmarkFilled : icons.bookmark}
                                                            resizeMode="cover"
                                                            style={styles.bkMark}                            
                                                        />
                                            </TouchableOpacity>
                                    }
                                </>                                               
                                :
                                    <TouchableOpacity
                                        onPress={()=> navigation.navigate("Login")}
                                        style={styles.headIcon} 
                                    >
                                                <Image 
                                                    source={showBookmark ? icons.bookmarkFilled : icons.bookmark}
                                                    resizeMode="cover"
                                                    style={styles.bkMark}                            
                                                />
                                    </TouchableOpacity>                                
                                }                                
                            </View>
                        }
                    />    
                </View>

                <View style={styles.ImgSticky} >
                    {/* Background Image */}  
                    <Animated.Image 
                        source={{ uri: eventban + '/' + eventdetail.event_image }}
                        resizeMode="cover"                
                        style={{
                            width: '130%',
                            height: HEADER_HEIGHT,
                            transform: [
                                {
                                    translateY: scrollY.interpolate({
                                        inputRange: [-HEADER_HEIGHT, 0, HEADER_HEIGHT],
                                        outputRange: [-HEADER_HEIGHT / 2, 0, HEADER_HEIGHT * 0.75]
                                    })
                                },
                                {
                                    scale: scrollY.interpolate({
                                        inputRange: [-HEADER_HEIGHT, 0, HEADER_HEIGHT],
                                        outputRange: [2, 1, 0.75]                            
                                    })
                                }
                            ]
                        }}
                    />
                    <View style={styles.overlay} />
                    
                </View>
            </View>
        )
    }


    function renderEventDescription(){
        return (
            <View>

                {/* --------- Cancel Message --------- */}
                { eventdetail.event_process == "cancel" &&
                    <View style={styles.msgCancel}>
                        <TextSemibold style={styles.cancelTxt}>
                            This event HAS been CANCEL 
                        </TextSemibold>
                    </View>
                }

                {/* --------- Postpone Message --------- */}
                { eventdetail.event_process == "postpone" &&
                    <View style={styles.msgPospone}>
                        <TextSemibold style={styles.posponeTxt}>
                            This event HAS been postponed  
                        </TextSemibold>
                    </View>
                }

                <View
                    style={styles.mainCover}
                >
                        {/* --------- Event Title --------- */}
                        <View style={styles.headCover} >
                            <View style={styles.w85} >
                                <TextBold style={styles.headTitle} >
                                    {eventdetail.event_name}
                                </TextBold>
                            </View>

                            <TouchableOpacity
                                onPress={ 
                                    user?.user?.user_id ? 
                                    ()=> navigation.navigate("ChatBox", {idevent: eventdetail}) : 
                                    ()=> navigation.navigate("Login")
                                }
                                style={styles.aItems}
                            >
                                <Ionicons name="chatbox-outline" size={25} color={colours.purple} />
                                <TextSemibold style={styles.bTxt1}>
                                    {chatData.length}
                                </TextSemibold>
                            </TouchableOpacity>
                        </View>  


                        <View>
                            <TextRegular
                                style={styles.eventDes}           
                            >
                                { truncate(eventdetail.event_description, 210) }
                            </TextRegular>
                            
                            <TouchableOpacity 
                                onPress={()=> navigation.navigate("ReadMore", {desmore: eventdetail})}
                            >
                                <TextSemibold style={styles.readm}>Read More</TextSemibold>
                            </TouchableOpacity>


                        </View>

                        
 

                </View>
            </View>
        )
    }


    function renderViewer(){
        return (
            <View>
                    <View style={styles.mainCover}>
                        {/* --------- Event Title --------- */}
                        <View style={styles.headCover}>

                                {/*--------- Viewer ---------*/}
                                <View>
                                    {eventdetail?.events_attend.length > 0 ?                                 
                                        <View style={styles.viewerCv} >
                                            <Viewers 
                                                attendData={eventdetail?.events_attend} 
                                                sizeImages='large' 
                                                numCount={eventdetail?.events_attend.length}
                                            />
                                            
                                            <View>
                                                    {eventdetail?.events_attend.length >= 3 ?
                                                        <View style={styles.vCount}>
                                                            <View style={styles.viewerCount} >
                                                                <TextSemibold style={{ color: colours.white}}>
                                                                    +{eventdetail?.events_attend.length}
                                                                </TextSemibold>
                                                            </View> 


                                                            <TextSemibold style={{ color: colours.purple}}>
                                                                going 
                                                            </TextSemibold>
                                                        </View>
                                                        :
                                                        <></>
                                                    }
                                            </View>

                                        </View>
                                    :
                                    <View style={styles.noUser}>
                                        <FontAwesome5 name="user-circle" size={22} color={colours.purple} />
                                        <TextSemibold>No Attendee</TextSemibold>
                                    </View>
                                    }
                                </View>

                                <FlatList 
                                    data = {attendeeData}
                                    listKey="event-attendee"  
                                    keyExtractor={item => item.id}
                                    ListFooterComponent = {
                                        <View>
                                                    {/*--------- Attend Data ---------*/}
                                                    <View>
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
                                                                defaultValue={eventdetail.event_id}
                                                        />
                                                        <TextInput
                                                                style={styles.hiddenText} 
                                                                onChangeText={text => setUserimage(text)}
                                                                placeholder="userimage"
                                                                defaultValue={user?.user?.user_image}
                                                        />
                                                    </View>
                                                    
                                                    {/*--------- Attend Button ---------*/}
                                                    { user?.user?.user_id ? 
                                                        <>
                                                                {attendeeData.length > 0 ? 
                                                                    <TouchableOpacity
                                                                        disabled={true}
                                                                        style={ styles.btnLine }
                                                                    >
                                                                        <TextSemibold style={styles.bTxt}>
                                                                            Attending
                                                                        </TextSemibold>

                                                                    </TouchableOpacity>

                                                                : 
                                                                    <TouchableOpacity
                                                                        disabled={btname == 'Attending' ? true : false}
                                                                        onPress={pressHandle}
                                                                        style={ styles.btnLine }
                                                                    >
                                                                        <TextSemibold style={styles.bTxt}>
                                                                            {btname}
                                                                        </TextSemibold>

                                                                    </TouchableOpacity>
                                                                }

                                                        </>
                                                    :
                                                            <TouchableOpacity
                                                                onPress={()=> navigation.navigate("Login")}
                                                                style={ styles.btnLine }
                                                            >
                                                                <TextSemibold style={styles.bTxt}>
                                                                    Attend
                                                                </TextSemibold>

                                                            </TouchableOpacity>
                                                    }

                                        </View>
                                    }
                                    />

                        </View>  


                        {/* --------- Event Notice --------- */}
                        {eventdetail.other_ticket == "ticketed" && eventdetail.ticket_statue != "active" &&
                                (
                                    <View style={styles.noticeCv} >
                                        <View>

                                            <View style={styles.noticeInner}>

                                                    <View style={styles.noticeSec} >
                                                        <View style={styles.noticeWd} >
                                                            <View style={styles.noticeTick} >
                                                                    <FontAwesome name="ticket" size={24} color={colours.purple} />
                                                            </View>
                                                        </View>
                                                        <View style={styles.noticeWd1}>
                                                            <TextRegular style={{color: colours.purple, fontSize: 12}}>
                                                                This event is a ticketed event, and the ticket is sold on 
                                                                their website or other selected platforms.
                                                            </TextRegular>
                                                        </View>

                                                    </View>

                                            </View>

                                        </View>
                                    </View>
                                )
                            }

                        <View style={styles.mb10} />

                    </View>  


                    <View style={styles.locationCv} >
                        <View style={styles.mb10} />
                        <View style={styles.mainCover}>


                            {eventdetail.tour_statue == "active" ? 
                            (
                                <View>
                                    <MoreDate 
                                        tourData={eventdetail?.tour} 
                                    />
                                </View>

                            ) : 
                            (
                                <View style={styles.infoCover}>
                                        {/* --------- Icon --------- */}
                                        <View style={styles.InfoIcon} >
                                            <Feather name="map-pin" size={22} color={colours.purple} />
                                        </View>

                                        {/* --------- Details --------- */}
                                        <View>
                                            <TextSemibold style={styles.infoTxt}  >
                                                {eventdetail.end_date} 
                                            </TextSemibold>
                                            <TextSemibold style={styles.infoSub}>
                                                {eventdetail.start_time} - {eventdetail.end_time}
                                            </TextSemibold>
                                        </View>
                                </View>
                            )}


                            <View style={styles.infoCover}>
                                <View style={styles.infoInner} >

                                            {/* --------- Icon --------- */}
                                            <View style={styles.InfoIcon} >
                                                <MaterialIcons name="event" size={22} color={colours.purple} />
                                            </View>

                                            {/* --------- Details --------- */}
                                            <View style={styles.infoWd}>

                                                {eventdetail.venue_address == "none" &&
                                                    <>
                                                        <TextSemibold style={ [styles.infoTxt, styles.cap] }  >
                                                            Virtual
                                                        </TextSemibold>
                                                        <TextSemibold style={styles.infoSub}>
                                                            Online Event
                                                        </TextSemibold>  
                                                    </>
                                                }

                                                {eventdetail.venue_address != "none" &&
                                                    <>                                                
                                                        <TextSemibold style={ [styles.infoTxt, styles.cap] }  >
                                                            {eventdetail.venue_name}
                                                        </TextSemibold>
                                                        <TextSemibold style={styles.infoSub}>
                                                                {eventdetail.venue_address}
                                                        </TextSemibold>
                                                    </>
                                                }
                                            </View>
                                            
                                            {/* --------- Arrow --------- */}
                                             <FlatList 
                                                data = {venData}
                                                listKey="check-venue"  
                                                keyExtractor={item => item.id}
                                                renderItem={({item}) => {
                                                    return (
                                                        <>    
                                                            { venData.length &&
                                                            <View style={styles.infoArrow} >
                                                                <TouchableOpacity
                                                                    onPress={ () => navigation.navigate ('VenueDetails', {venuedetail: item}) }
                                                                >
                                                                    <MaterialIcons name="keyboard-arrow-right" size={22} color={colours.purple} />
                                                                </TouchableOpacity>
                                                            </View>
                                                            }
                                                        </>
                                                    )
                                                }}
                                            />  

                                </View>


                            </View>


                        </View>
                    </View>



            </View>


        )
    }


    function renderEventArtist() {
        if( eventdetail.artist_statue == 'active' ){
            
            return (
                <View
                >
                        {/* --------- EventArtist Title --------- */}

                        <View style={ [styles.mainCover, styles.mVert] }  >
                            <View>

                                <TextBold
                                    style={styles.headTitle1}
                                >
                                    Event Artist
                                </TextBold>


                            </View>  
                        </View>



                        <View
                            style={styles.artistCv}
                        >
                                <View
                                    style={styles.artistInner}                
                                >
                                            <FlatList 
                                                data = {artistData}
                                                keyExtractor={item => item.id} 
                                                listKey="event-artist" 
                                                showsHorizontalScrollIndicator = {false} 
                                                horizontal
                                                renderItem={({item}) => {
                                                    return (
                                                        <View>
                                                            <TouchableOpacity
                                                                onPress={() => {
                                                                    navigation.navigate ('ArtistDetails', {artistdetail: item});
                                                                }}
                                                            >
                                                                    <CardProfile 
                                                                        eimage={item.artist_image}
                                                                        title={item.artist_name}
                                                                    />
                                                            </TouchableOpacity>
                                                        </View>
                                                    )
                                                }}
                                            />
                                </View>
                        </View>
                </View>
            )

        }
    }


    function renderEventMap(){
        return (
            <>
                {eventdetail.venue_address != "none" &&
                    <View style={styles.mapCover}>                  
                        <MapView
                            style={styles.mapInner}
                            initialRegion={{
                                latitude: parseFloat(eventdetail.latitude),
                                longitude: parseFloat(eventdetail.longitude),
                                latitudeDelta: 0.0063,
                                longitudeDelta: 0.0063,
                            }}
                        />

                        <View
                            style={styles.mapIcon}
                        >
                                <TouchableOpacity
                                    onPress={() => openMap( eventdetail.latitude, eventdetail.longitude ) }
                                >
                                    <EvilIcons name="external-link" size={24} color="white" />
                                </TouchableOpacity>
                        </View>
                    </View>
                }

            </>
        )
    }

    function renderSimilarEvent() {
        return (
            <View
            >
                    {/* --------- Similar Evevt Title --------- */}
                    <View style={ [styles.mainCover, styles.mVert1] }  >
                        <View>

                            <TextBold
                                style={styles.headTitle1}
                            >
                                More Event
                            </TextBold>


                        </View>  
                    </View>

                    {/* --------- Evevt List --------- */}
                    <View
                        style={{
                            marginHorizontal: 20
                        }}                
                    >
                        <FlatList 
                            data = {similarData}
                            horizontal
                            listKey="slider-banner"  
                            keyExtractor={item => item.id}
                            showsHorizontalScrollIndicator = {false} 
                            renderItem={({item}) => {
                                return (
                                    <EventCard 
                                        containerStyle={{
                                            padding: 0
                                        }}
                                        bannerItem = {item}
                                        onPress={ () => navigation.navigate ('EventDetails', {eventdetail: item}) }
                                    />
                                )
                            }}                   
                        />

                    </View>   
            </View>
        )
    }



    function renderTicketButton() {
        return(
            <View>   

                { eventdetail.event_link ?

                    <>

                                    <View style={styles.ticketCv} >
                                        <View style={styles.mainCover}>
                                            <Pressable 
                                                style={styles.submitBtn}
                                                onPress={ ()=>{ Linking.openURL(eventdetail.event_link)}} 
                                            >
                                                <TextBold style={styles.fontColor}>Join Event</TextBold>
                                            </Pressable>
                                        </View>
                                    </View>
                    </>
                    
                    :
                        <>
                                    {eventdetail.ticket_statue == "active" ? 
                                    (
                                        <>
                                            {/* <TextRegular>{sumTotal} - {soldEventTicket.length}</TextRegular> */}
                                            {/* if it is active show button */}
                                            <View
                                                style={styles.ticketCv}
                                            >
                                                {sumTotal >= soldEventTicket.length ?
                                                    <View style={styles.mainCover}>
                                                            <TouchableOpacity 
                                                                style={styles.submitBtn}
                                                                onPress={()=> navigation.navigate("TicketType", {idevent: eventdetail})} 
                                                            >
                                                                <TextBold style={styles.fontColor}>Buy Tickets</TextBold>
                                                            </TouchableOpacity>
                                                    </View>
                                                :
                                                    <View style={styles.mainCover}>
                                                            <View 
                                                                style={styles.submitBtn1}
                                                            >
                                                                <TextBold style={styles.fontColor}>SOLD OUT</TextBold>
                                                            </View>
                                                    </View>
                                                }
                                            </View>
                                        </>
                    
                                    ) 
                                    : eventdetail.ticket_statue == "register" ? 
                                    (
                                            //if it is active show button
                                            <View
                                                style={styles.ticketCv}
                                            >
                                                    <View style={styles.mainCover}>
                                                            <TouchableOpacity 
                                                                style={styles.submitBtn}
                                                                onPress={() => setModalVisible(true)}
                                                            >
                                                                <TextBold style={styles.fontColor}>Register</TextBold>
                                                            </TouchableOpacity>
                                                    </View>
                                            </View>
                                    )
                                    : 
                                    (
                                            //else show view
                                            <View
                                                style={styles.noTicketCv}
                                            />
                    
                                    )}
                        </>
                }



            </View>
        )
    }

    
 

    return (
        <View style={styles.container}>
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

                                        <TextBold style={styles.modalTitle}>
                                            Event Registration
                                        </TextBold>

                                        <View style={styles.enoticeInner}>
                                            <View style={styles.enoticeSec} >
                                                <View style={styles.enoticeWd} >
                                                    <View style={styles.enoticeTick} >
                                                            <FontAwesome name="ticket" size={24} color={colours.purple} />
                                                    </View>
                                                </View>
                                                <View style={styles.enoticeWd1}>

                                                        <View style={styles.infoWd1}>
                                                            <TextBold style ={ [styles.infoTitle1, styles.cap]}>
                                                                {eventdetail.event_name}
                                                            </TextBold>

                                                            <TextSemibold style={ [styles.infoTxt1, styles.cap] }  >
                                                                {eventdetail.venue_name}
                                                            </TextSemibold>

                                                            <TextSemibold style={styles.infoSub1}>
                                                                {eventdetail.start_date}, { eventdetail.start_time }  - { eventdetail.end_time } 
                                                            </TextSemibold>
                                                        </View>

                                                </View>

                                            </View>
                                        </View>

                                        <Pressable
                                            style={styles.button}
                                            onPress={() => setModalVisible(!modalVisible)}
                                        >
                                                <View style={styles.close}>
                                                    <AntDesign name="closecircleo" size={24} color={colours.purple} />
                                                </View>
                                        </Pressable>



                                        <Formik
                                            initialValues={{ email: '', first_name: '', last_name: '' }}
                                            onSubmit={handleSubmit}
                                            // onSubmit={ values => console.log(values) }
                                            validationSchema={validationSchema}
                                        >
                                        { ({ handleChange, handleSubmit, errors, setFieldTouched, touched, isSubmitting   }) => (
                                        <> 
           
                                            { mStatus == "200" &&
                                                <TextSemibold style={styles.redMsg}>{redMessage} </TextSemibold>
                                            }
                                            { mStatus == "201" &&
                                                <TextSemibold style={styles.greenMsg}>{sucMessage}</TextSemibold>
                                            }

                                            <TextInput
                                                autoCapitalize='none'
                                                onChangeText={handleChange("first_name")}
                                                onBlur={() => setFieldTouched('first_name')}
                                                placeholderTextColor={colours.gray1}
                                                placeholder = 'First Name'
                                                // keyboardType='first-name'
                                                style={styles.inputField}
                                            />
                                            
                                            <ErrorMessage error={errors.first_name} visible={touched.first_name} />

                                            <TextInput
                                                autoCapitalize='none'
                                                onChangeText={handleChange("last_name")}
                                                onBlur={() => setFieldTouched('last_name')}
                                                placeholderTextColor={colours.gray1}
                                                placeholder = 'Last Name'
                                                // keyboardType='first-name'
                                                style={styles.inputField}
                                            />
                                            <ErrorMessage error={errors.last_name} visible={touched.last_name} />

                                            <TextInput
                                                autoCapitalize='none'
                                                onChangeText={handleChange("email")}
                                                onBlur={() => setFieldTouched('email')}
                                                placeholderTextColor={colours.gray1}
                                                placeholder = 'Email Address'
                                                // keyboardType='email-address'
                                                style={styles.inputField}
                                            />
                                            <ErrorMessage error={errors.email} visible={touched.email} />

                                            <View>
                                                {!isSubmitting &&
                                                    <TouchableOpacity 
                                                        style={styles.submitBtn}
                                                        onPress={ handleSubmit }
                                                    >
                                                        <TextBold style={styles.fontColor}>Submit</TextBold>
                                                    </TouchableOpacity>
                                                }

                                                {isSubmitting &&
                                                    <TouchableOpacity 
                                                        style={styles.submitBtn}
                                                        disabled={true}
                                                    >
                                                        <ActivityIndicator size="large" color={colours.white}/>
                                                    </TouchableOpacity>
                                                }
                                            </View>  

                                        </>
                                        )}
                                        </Formik>

                                        
                                </View>
                            </View>
                        </View>
                </Modal>

            <Animated.FlatList 
                data = {eventdetail.eventData}
                keyExtractor={item => item.id}
                showsVerticalScrollIndicator = {false} 
                ListEmptyComponent={
                    <View>
                        {/* --------- Header --------- */}
                        {renderEventCardHeader()}

                        {/* ---------Event Title and Description --------- */}
                        {renderEventDescription()}       

                        {/* --------- Event Title and Description ---------*/}
                        {renderViewer()}            

                        {/* --------- Event with Artist  --------- */}
                        {renderEventArtist()}

                        {/* --------- Event Map  --------- */}
                        {renderEventMap()}

                        {/* --------- SimilarEvent  --------- */}
                        {renderSimilarEvent()}
                   
                    </View>
                } 
                scrollEventThrottle={16}
                onScroll={Animated.event([
                    { nativeEvent: { contentOffset: { y: scrollY } } }
                ], {useNativeDriver: true})}
            />


            {/* ------ Header Bar------ */}
            {renderHeaderBar()}
            {renderTicketButton()}

            <StatusBar style="auto" />   
        </View>
    )
}

export default EventDetails


