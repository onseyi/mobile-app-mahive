import React, {useRef, useState, useEffect} from 'react'
import { StyleSheet, View, TouchableOpacity, TextInput } from 'react-native'
import { userFollowing, userFollowVenue } from '../api/listings'
import { useNavigation } from '@react-navigation/native';
import { colours } from '../constants';
import TextSemibold from '../constants/TextSemibold';
import axios from 'axios'

const FollowVenue = ({mUser, vId, vName, vImage}) => {
  const navigation = useNavigation();
  const [venFollow, setVenfollow] = useState([]);
  const [fwname, setFwname] = useState("Follow");
  const [user_id, setUserid] = useState('');
  const [venue_id, setVenid] = useState('');
  const [venue_name, setVename] = useState('');
  const [follow_type, setType] = useState('');
  const [follow_image, setVenimage] = useState('');
  const venue = 'venue';
  const mountedRef = useRef(true);


  useEffect(() => {
      axios.get(userFollowVenue + mUser +'/'+ vId)
        .then((response) => {
            if (!mountedRef.current) return null
            setVenfollow(response.data)
        })
        .catch(error => {
            if (!mountedRef.current) return null
            console.log(error)
        });
  }, []);
  

    const pressHandle = () => {
        setFwname("Following")
        axios.post(userFollowing, {
            user_id: user_id || mUser,
            venue_id: venue_id || vId,
            venue_name: venue_name || vName,
            follow_type: follow_type || venue,
            follow_image: follow_image || vImage
        })
        .then(response => {
          console.log(response.data);
        })
        .catch(error => { 
            console.log(error.response)
        });
    }

  return (
              <View>
                            <TextInput
                                style={styles.hiddenText} 
                                onChangeText={text => setUserid(text)}
                                placeholder="userid"
                                defaultValue={mUser}
                            />
                            <TextInput
                                style={styles.hiddenText} 
                                onChangeText={text => setVenid(text)}
                                placeholder="venueid"
                                defaultValue={vId}
                            />
                            <TextInput
                                style={styles.hiddenText} 
                                onChangeText={text => setVename(text)}
                                placeholder="venue name"
                                defaultValue={vName}
                            />
                            <TextInput
                                style={styles.hiddenText} 
                                onChangeText={text => setType(text)}
                                placeholder="name type"
                                defaultValue="venue"
                            />
                            <TextInput
                                style={styles.hiddenText} 
                                onChangeText={text => setVenimage(text)}
                                placeholder="venue image"
                                defaultValue={vImage}
                            />


                            { mUser ? 
                                    <>                                
                                    {venFollow.length > 0 ? 
                                            <TouchableOpacity
                                                disabled={true}
                                                style={ styles.btnLine }
                                            >
                                                <TextSemibold style={styles.bTxt}>
                                                    Following
                                                </TextSemibold>
                                            </TouchableOpacity>
                                    :
                                            <TouchableOpacity
                                                disabled={fwname == 'Following' ? true : false}
                                                onPress={pressHandle}
                                                style={ styles.btnLine }
                                            >
                                                <TextSemibold style={styles.bTxt}>
                                                    {fwname}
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
                                            Follow
                                        </TextSemibold>
                                    </TouchableOpacity>
                            }                        
                </View>
  )
}

export default FollowVenue

const styles = StyleSheet.create({
  btnLine:{
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colours.purple,
    borderRadius: 5,
    padding: 8
  },
  bTxt:{
      fontSize: 13,
      color: colours.purple
  },
  hiddenText:{
      opacity: 0, 
      height: 0
  },
})