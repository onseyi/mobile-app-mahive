import React, { useState, useEffect, useRef } from 'react'
import { View, FlatList, TouchableOpacity } from 'react-native'

import ActivityIndicator from '../components/ActivityIndicator'
import { CardProfile } from '../ecard'
import { artistLink } from '../api/listings'
import { useNavigation } from '@react-navigation/native';
import axios from 'axios'

const ArtistEvent = () => {
    const navigation = useNavigation();
    const [artistData, setArtist] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const mountedRef = useRef(true)

    const getData = async () => {
        setIsLoading(true)
        await axios.get(artistLink)
            .then((response) => {
                if (!mountedRef.current) return null
                setArtist(response.data)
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
                    data={artistData}
                    horizontal
                    listKey="event-artist"
                    keyExtractor={item => item.id}
                    showsHorizontalScrollIndicator={false}
                    renderItem={({ item }) => {
                        return (
                            <View>
                                <TouchableOpacity
                                    onPress={() => { navigation.navigate('ArtistDetails', { artistdetail: item }); }}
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
            }
        </View>
    )
}

export default ArtistEvent