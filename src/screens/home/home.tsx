import { router } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';

interface Ilist 
{
    "id": "ac7",
    "url": "https://api.adviceslip.com/advice",
    "width": 1500,
    "height": 2300
}




export const Home = () => {
    return(
        <View>
    

           <TouchableOpacity onPress={() => router.navigate("./details")}>
            <Text>ver conselhos </Text>
                




            </TouchableOpacity>

       
            
        </View>
    )

    
}
