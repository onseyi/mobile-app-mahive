import React, { useState, useEffect, useRef } from 'react'
import { View, FlatList, TouchableOpacity } from 'react-native'
import ActivityIndicator from '../components/ActivityIndicator'
import { CardItem } from '../ecard'
import { recentEvent } from '../api/listings'
import { useNavigation } from '@react-navigation/native';
import axios from 'axios'

const RecentEvent = () => {
    const navigation = useNavigation();
    const [recentData, setRecent] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const mountedRef = useRef(true)

    const getData = async () => {
        setIsLoading(true)
        await axios.get(recentEvent)
            .then((response) => {
                if (!mountedRef.current) return null
                setRecent(response.data)
                setIsLoading(false)
            })
            .catch(error => {
                if (!mountedRef.current) return null
                console.log(error)
            });
    }

    useEffect(() => {
        getData();
        return () => {
            mountedRef.current = false
        }
    }, []);

    return (
        <View>
            {isLoading ? (
                <ActivityIndicator visible={true} />
            ) :
                <FlatList
                    data={recentData}
                    listKey="recent-event"
                    keyExtractor={item => item.id}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }) => {
                        return (
                            <TouchableOpacity onPress={() => navigation.navigate('EventDetails', { eventdetail: item })}>
                                <CardItem
                                    eimage={item.event_image}
                                    title={item.event_name}
                                    subtitle={item.venue_name}
                                    day={item.start_date}
                                    month={item.start_date}
                                    stime={item.start_time}
                                    etime={item.end_time}
                                    sticket={item.ticket_statue}
                                />
                            </TouchableOpacity>
                        )
                    }}
                />
            }
        </View>
    )
}

export default RecentEvent