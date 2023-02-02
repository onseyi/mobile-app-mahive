import React, {useState, useEffect, useRef} from 'react'
import { StatusBar } from 'expo-status-bar';
import { View, TouchableOpacity, FlatList} from 'react-native'
import ActivityIndicator from '../../components/ActivityIndicator';
import styles from './styles';
import { MaterialIcons } from '@expo/vector-icons';
import { CardItem } from '../../ecard'
import  { loadEventCat }  from '../../api/listings'
import { colours } from '../../constants';
import TextBold from '../../constants/TextBold';
import axios from 'axios'


const EventList = ( {navigation, route} ) => {

    const { eventlist } = route.params;
    
    const [eventData, setEvent] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const mountedRef = useRef(true);


    const getData = async () => {
        setIsLoading(true)
        await axios.get(loadEventCat + eventlist.category_id + '&page=' +currentPage)
        .then((response) => {
            if (!mountedRef.current) {
                if (currentPage > 1) {
                    setEvent([...eventData, ...response.data.data])
                    setIsLoading(false)
                    return
                }
                return null
            }
            setEvent([...eventData, ...response.data.data])
            setIsLoading(false)
            mountedRef.current = false
        })
        .catch((error) => { console.log(error)  });
    }

    useEffect(() => {    
        getData();
        return () => {
            mountedRef.current = false
        }
    }, [currentPage]);



    const renderItem = ({item}) => {
        return(
            <View style={styles.mainCover}  >                            
                <TouchableOpacity
                    onPress={ () => navigation.navigate ('EventDetails', {eventdetail: item}) }
                >
                    <CardItem 
                        eimage={item.event_image}
                        title={item.event_name}
                        subtitle={item.venue_name}
                        day={item.start_date}
                        month={item.start_date}
                        stime={item.start_time }
                        etime={item.end_time}
                        sticket={item.ticket_statue}
                    />

                </TouchableOpacity>
            </View>
        )
    }

    const renderLoader = () => {
        return (
            isLoading ?
            <View style={styles.sLoader}>
                <ActivityIndicator visible={true} />
            </View> : null
        )
    }

    const LoadMoreItem = () => {
        setCurrentPage(currentPage + 1);
    }    


    return (
        <View style={styles.container}>
            <View
                style={styles.headList}
            >
                <View style={styles.mainCover}>
                    <View style={styles.headInner}>
                    
                        <TouchableOpacity
                            onPress={() => navigation.goBack()}  
                            style={styles.w10}   
                        >
                            <MaterialIcons name="keyboard-arrow-left" size={28} color={colours.darkPurple} />
                        </TouchableOpacity>


                        <View
                            style={styles.w80} 
                        >
                            <TextBold
                                style={styles.headTxt}
                            >
                                {eventlist.event_category}
                            </TextBold>
                        </View>

                        <View style={styles.w10} ></View>

                    </View>
                </View>
            </View>




            <View style={styles.bgColor}>
                    <FlatList 
                        data = {eventData}
                        listKey="event-list-load" 
                        keyExtractor={item => item.id.toString()}
                        renderItem={renderItem}
                        ItemSeparatorComponent={ () => 
                            <View style={styles.mH}>
                                <View style={styles.line} />
                            </View> 
                        }
                        ListFooterComponent = {renderLoader}
                        onEndReached={LoadMoreItem}
                        onEndReachedThreshold={0}
                    />
            </View>
           


            <StatusBar style="auto" />   
        </View>
    )
}

export default EventList

