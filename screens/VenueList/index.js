import React,{useState, useEffect, useRef, useCallback}  from 'react'
import { StatusBar } from 'expo-status-bar';
import { View, FlatList, TouchableOpacity, Dimensions, Image, Platform } from 'react-native'
import ActivityIndicator from '../../components/ActivityIndicator';
import styles from './styles';
import { MaterialIcons } from '@expo/vector-icons';
import { CardDetail } from '../../ecard'
import { colours, icons } from '../../constants';
import  { loadVenue, venueban, venueFind }  from '../../api/listings'
import TextBold from '../../constants/TextBold';
import { AutocompleteDropdown } from 'react-native-autocomplete-dropdown'
import axios from 'axios'

const truncate = (str, n) => {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
};

const VenueList = ( {navigation} ) => {
    const [loading, setLoading] = useState(false)
    const [suggestionsList, setSuggestionsList] = useState(null)
    const [selectedItem, setSelectedItem] = useState(null)
    const dropdownController = useRef(null)
    const searchRef = useRef(null)
    const mountedRef = useRef(true);
    const [venueData, setVenue] = useState([]);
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
        const response = await fetch(venueFind)
        const items = await response.json()
        const suggestions = items
            .filter(value => value.venue_name.toLowerCase().includes(filterToken))
            .map(value => ({
              id: value.id,
              title: value.venue_name,
              pix: value.venue_image,
              add: value.venue_address,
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
        await axios.get(loadVenue + currentPage)
        .then((response) => {
            if (!mountedRef.current) {
                if (currentPage > 1) {
                    setVenue([...venueData, ...response.data.data])
                    setIsLoading(false)
                    return
                }
                return null
            }            
            setVenue([...venueData, ...response.data.data])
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
            <View style={styles.headList}>
                <View style={styles.mainCover}>
                    <View style={styles.headInner}>

                        <TouchableOpacity
                            onPress={() => navigation.goBack()}   
                            style={styles.w10} 
                        >
                            <MaterialIcons name="keyboard-arrow-left" size={28} color={colours.darkPurple} />
                        </TouchableOpacity>

                        <View style={styles.w80}>
                            <TextBold style={styles.headTxt}>
                                Find Event by Venue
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
                                    onPress={() => navigation.navigate ('VenueDetails', {venuedetail: value.alldata})}
                                >
                                    <CardDetail 
                                        host= {venueban}
                                        eimage={value.pix}
                                        title={value.title}
                                        subtitle={value.add}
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
                        data = {venueData}
                        listKey="venue-list-load"  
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

export default VenueList
