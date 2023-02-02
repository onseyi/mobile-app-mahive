import React,{useState, useEffect, useRef, useCallback}  from 'react'
import { StatusBar } from 'expo-status-bar';
import {View, FlatList, TouchableOpacity, Dimensions, Image, Platform } from 'react-native'
import ActivityIndicator from '../../components/ActivityIndicator';
import styles from './styles';
import { CardDetail} from '../../ecard'
import { colours, icons } from '../../constants';
import  { loadArtist, artistban, artistFind }  from '../../api/listings'
import { MaterialIcons } from '@expo/vector-icons';
import TextBold from '../../constants/TextBold';
import { AutocompleteDropdown } from 'react-native-autocomplete-dropdown'
import axios from 'axios'

const ArtistList = ({navigation}) => {
    const [loading, setLoading] = useState(false)
    const [suggestionsList, setSuggestionsList] = useState(null)
    const [selectedItem, setSelectedItem] = useState(null)
    const dropdownController = useRef(null)
    const searchRef = useRef(null)

    const [artistData, setArtist] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const dropHeight = Platform.OS === "android" ? 0.5 : 0.52; 

    const getSuggestions = useCallback(async q => {
        const filterToken = q.toLowerCase()

        if (typeof q !== 'string' || q.length < 1) {
            setSuggestionsList(null)
            return
        }
        setLoading(true)
        const response = await fetch(artistFind)
        const items = await response.json()
        const suggestions = items
            .filter(value => value.artist_name.toLowerCase().includes(filterToken))
            .map(value => ({
              id: value.id,
              title: value.artist_name,
              pix: value.artist_image,
              cat: value.artist_category,
              alldata: value,
            }))

            setSuggestionsList(suggestions)
            setLoading(false)
      }, [])
    
    
    const onClearPress = useCallback(() => {
        setSuggestionsList(null)
    }, [])

    const onOpenSuggestionsList = useCallback(isOpened => {}, [])

    const getData = async () => {
        setIsLoading(true)
        await axios.get(loadArtist+currentPage)
        .then((response) => {
            setArtist([...artistData, ...response.data.data])
            setIsLoading(false)
        })
        .catch((error) => { console.log(error)  });
    }

    useEffect(() => {    
        getData();
    }, [currentPage]);



    const renderItem = ({item}) => {
        return(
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
                            <TextBold style={styles.headTxt}>
                                Find Event by Artist
                            </TextBold>
                        </View>

                        <View style={styles.w10} ></View>

                    </View>
                </View>
            </View>


            <View>
                <View style={[ styles.bgColorInner, Platform.select({ ios: { zIndex: 1 } }) ]} >
                    <View>
                        <Image 
                            source={icons.search}
                            style={styles.sbarIcon}
                        />

                        <AutocompleteDropdown 
                            ref={searchRef}
                            controller={controller => {
                            dropdownController.current = controller
                            }}
                            direction={Platform.select({ ios: 'down' })}
                            dataSet={suggestionsList}
                            onChangeText={getSuggestions}
                            onSelectItem={value => {
                                value && setSelectedItem(value.id)
                            }}
                            debounce={600}
                            suggestionsListMaxHeight={Dimensions.get('window').height * dropHeight}
                            onClear={onClearPress}
                            onOpenSuggestionsList={onOpenSuggestionsList}
                            loading={loading}
                            textInputProps={{
                                placeholder: 'Search Here ...',
                                autoCorrect: false,
                                autoCapitalize: 'none',
                                placeholderTextColor: colours.gray1,
                                style: {
                                    paddingLeft: 44,
                                  },
                            }}
                            inputContainerStyle={{
                                backgroundColor: colours.white,
                                borderColor: colours.gray3,
                                borderWidth: 2,
                                borderRadius: 30,
                                marginHorizontal: 20,
                            }}
                            suggestionsListContainerStyle={{
                                marginTop: 12.5,
                                backgroundColor: colours.lightPurple,
                                borderRadius: 0,
                                shadowRadius: 0,
                                shadowOpacity: 0,
                                elevation: 0, 
                                borderTopColor: colours.gray9,
                                borderTopWidth: 1,
                            }}
                            containerStyle={{ flexGrow: 1, flexShrink: 1 }}
                            renderItem={(value, text) => 
                                <TouchableOpacity
                                    onPress={() => navigation.navigate ('ArtistDetails', {artistdetail: value.alldata})}
                                >
                                    <CardDetail 
                                        host= {artistban}
                                        eimage={value.pix}
                                        title={value.title}
                                        subtitle={value.cat}
                                    />
                                </TouchableOpacity>
                            }
                            inputHeight={50}
                            showChevron={false}
                            closeOnBlur={false}
                        />
                    </View>
                </View>


                <FlatList 
                    data = {artistData}
                    listKey="artist-data"
                    keyExtractor={item => item.id} 
                    renderItem={renderItem}
                    ListFooterComponent = {renderLoader}
                    onEndReached={LoadMoreItem}
                    onEndReachedThreshold={0}                
                />
            </View>

            <StatusBar style="auto" />  
        </View>
    )

}

export default ArtistList
