import React, {useEffect, useState, useContext, useRef} from 'react'
import { StatusBar } from 'expo-status-bar';
import { View, FlatList, TouchableOpacity, Pressable, Linking } from 'react-native'
import ActivityIndicator from '../../components/ActivityIndicator';
import { Image } from 'react-native-expo-image-cache'
import { colours } from '../../constants';
import { MaterialIcons, Feather } from '@expo/vector-icons';
import { manageEvent, eventban, userban } from '../../api/listings';
import { TicketSold, AttendingEvent, BookmarkNum, RegEventUser } from '../../components';
import AuthContext from '../../auth/context';
import styles from './styles';
import TextRegular from '../../constants/TextRegular';
import TextSemibold from '../../constants/TextSemibold';
import TextBold from '../../constants/TextBold';
import axios from 'axios'

const truncate = (str, n) => {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
};

const ManageEvent = ({navigation}) => {
    const { user, setUser } = useContext(AuthContext);
    const [meventData, setMevent] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const mountedRef = useRef(true);

    useEffect(() => {
        setIsLoading(true)
        axios.get(manageEvent + user?.user?.user_id)
        .then((response) => {
            if (!mountedRef.current) return null
            setMevent(response.data)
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
            </View> : <View  style={styles.marginFooter} />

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
                      Manage Events
                  </TextSemibold>

                  <Image 
                    // uri={ images.userPix}
                    // source={images.userPix}
                    // uri = {userban + '/' + images.userPix}
                    uri={userban + '/' + user?.user?.user_image}
                    style={styles.usrSz}
                  />

              </View>
          </View>


          <View style={styles.subTitle}>
              <TextSemibold  style={styles.sTxt}>
                  Manage Events
              </TextSemibold>

              <MaterialIcons name="event" size={24} color={colours.purple} />
          </View>



              <FlatList
                    data = {meventData}
                    listKey="managEvent"
                    keyExtractor={item => item.id}
                    showsVerticalScrollIndicator = {false} 
                    renderItem={({item}) => {
                      return (                  
                        <View style={styles.manageContain}>
                              <View style={styles.mCV}>

                                  <View style={styles.innerMcv} >
                                      <View style={styles.eCover}>
                                        <TouchableOpacity
                                            onPress={ () => navigation.navigate ('EventDetails', {eventdetail: item}) }
                                        >
                                            <Image 
                                                uri = {eventban + '/' + item.event_image}
                                                style={styles.ePix}
                                            />
                                        </TouchableOpacity>

                                          <View style={styles.txtW}>
                                              <Pressable 
                                                style={styles.arrowLink} 
                                                onPress={() => {
                                                    Linking.openURL('https://app.mahive.co/login');          
                                                }}
                                              >
                                                  <Feather name="arrow-up-right" size={15} color="white" />
                                              </Pressable>

                                              <TextBold style={styles.eventH1}>
                                                  { truncate(item.event_name, 25) }
                                              </TextBold>
                                              <TextSemibold style={styles.eventH2}>
                                                  {item.venue_address}
                                              </TextSemibold>
                                              <TextSemibold style={styles.eventH3}>
                                                  {item.start_date}
                                              </TextSemibold>
                                          </View>

                                      </View>
                                  </View>


                                  <View style={styles.innerMcv1}>

                                      <View style={styles.counter}>

                                          <View style={styles.sec}>
                                            { item.ticket_statue != 'register'
                                            ?
                                                <TicketSold eid={item.event_id} />
                                            :
                                                <RegEventUser eid={item.event_id} />
                                            }
                                          </View>

                                          <View style={styles.sec}>
                                              <TextRegular style={styles.numUser}>
                                                {('0' + item.views).slice(-2) }
                                              </TextRegular>
                                              <TextSemibold style={styles.labelUser}>User Viewed</TextSemibold>
                                          </View>

                                          <View>
                                              <AttendingEvent eid={item.event_id} />
                                          </View>

                                          <View>
                                              <BookmarkNum eid={item.event_id} />
                                          </View>

                                      </View>

                                  </View>

                              </View>
                        </View>
                      )
                      }
                    }
                    ListFooterComponent = {renderLoader}
              />
          <StatusBar style="auto" />           
      </View>
  )
}

export default ManageEvent