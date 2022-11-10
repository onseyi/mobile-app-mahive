import React from 'react'
import { View, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { colours } from '../constants';
import { MaterialIcons } from '@expo/vector-icons'; 
import TextSemibold from '../constants/TextSemibold';
import { useNavigation } from '@react-navigation/native';


const PanelList = ({panel_url, panel_icon, panel_name}) => {
    const navigation = useNavigation();

    return (
        <TouchableOpacity
            onPress={ () => navigation.navigate (panel_url) }
        >

            <View style={styles.listInner}  >
                <View style={styles.listRow} >
                    <View style={styles.iconCv}>
                        <Image 
                            source={panel_icon}
                            style={styles.iconSz}
                        />
                    </View>

                    <TextSemibold>
                        { panel_name }  
                    </TextSemibold>
                </View>
                
                <MaterialIcons name="keyboard-arrow-right" size={26} color={colours.gray5} />
            </View>


        </TouchableOpacity>
    )
}

export default PanelList

const styles = StyleSheet.create({
      listInner:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 20,
        paddingHorizontal: 20,
        borderColor: colours.gray0,
        borderBottomWidth: 1,
        marginHorizontal: 20 
      },
      listRow:{
        flexDirection: 'row',
        alignItems: 'center'
      },
      iconCv:{
        width: 40,
        height: 40,
        borderRadius: 5,
        marginRight: 10,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colours.lightPurple2
      },
      iconSz:{
          width: 18,
          height: 18, 
      }
})