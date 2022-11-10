import React from 'react'
import { TouchableOpacity } from 'react-native'
import { CardItem } from '../ecard'


const MoreEvent = ({ mItem, onPress}) => {
  return (
        <TouchableOpacity
            onPress={onPress}
            style={{marginHorizontal: 20}}
        >
                <CardItem 
                    eimage={mItem.event_image}
                    title={mItem.event_name}
                    subtitle={mItem.venue_name}
                    day={mItem.start_date}
                    month={mItem.start_date}
                    stime={mItem.start_time }
                    etime={mItem.end_time}
                    sticket={mItem.ticket_statue}
                />
        </TouchableOpacity>
  )
}

export default MoreEvent