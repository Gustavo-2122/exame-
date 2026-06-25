import { View, Image} from 'react-native';


export const Details = () => {

  return (
    <View>
       <Image source={{ uri: "https://api.adviceslip.com/advice"}}style ={{ width: 200, height: 200}} />
    </View>
  )
}