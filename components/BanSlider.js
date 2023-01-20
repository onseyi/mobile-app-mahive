import React, { useState, useEffect, useRef } from 'react'
import { StyleSheet, View, Dimensions, Linking, Pressable } from 'react-native'
import ActivityIndicator from '../components/ActivityIndicator'
import { Image } from 'react-native-expo-image-cache'
import { SwiperFlatList } from 'react-native-swiper-flatlist'
import { colours } from '../constants';
import { banAdvert, advertban } from '../api/listings'
import TextSemibold from '../constants/TextSemibold';

import axios from 'axios'

const { width } = Dimensions.get("window");

const BanSlider = () => {
    const [banData, setBanner] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const mountedRef = useRef(true)

    const getData = async () => {
        setIsLoading(true)
        await axios.get(banAdvert)
            .then((response) => {
                if (!mountedRef.current) return null
                setBanner(response.data)
                setIsLoading(false)
                mountedRef.current = false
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
        <View style={styles.wrapper}>
            {/* {banData != "" && (
                <TextSemibold
                    style={styles.title}
                >
                    Promoted
                </TextSemibold>
            )} */}

            {isLoading ? (
                <ActivityIndicator visible={true} />
            ) :
                <SwiperFlatList
                    autoplay
                    autoplayDelay={5}
                    autoplayLoop
                    index={0}
                    showPagination={false}
                    data={banData}
                    renderItem={({ item }) => {
                        return (
                            <View>
                                { item.ad_url_stand === "none" ?

                                        <View style={styles.slide}>
                                            <Image
                                                uri={advertban + '/' + item.ad_image}
                                                resizeMode="cover"
                                                style={styles.imageSize}
                                            />
                                        </View>

                                :

                                        <Pressable
                                            style={styles.slide}
                                            onPress={() => {
                                                Linking.openURL(item.ad_url);          
                                            }}
                                        >
                                            <Image
                                                uri={advertban + '/' + item.ad_image}
                                                resizeMode="cover"
                                                style={styles.imageSize}
                                            />
                                        </Pressable>

                                }

                            </View>
                        )
                    }}
                />
            }

        </View>
    )
}


const styles = StyleSheet.create({
    wrapper: {
        marginVertical: 25
    },

    imageSize: {
        width: width,
        height: 200,
    },

    slide: {
        width: width,
        height: 200,
    },
    title: {
        position: 'relative',
        top: -10,
        marginHorizontal: 20,
        color: colours.purple,
        fontSize: 10
    }


})

export default BanSlider