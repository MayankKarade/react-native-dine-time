import DateTimePicker from "@react-native-community/datetimepicker";
import { useState } from "react";
import { Platform, Text, TouchableOpacity, View } from "react-native";

const DatePickerComponent = ({ date, setDate }) => {
  const [show, setShow] = useState(false);

  const onChangeDate = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShow(false);
    if (currentDate) {
      setDate(currentDate);
    }
  };

  const handlePress = () => {
    setShow(true);
  };

  return (
    <View className="flex flex-row">
      <TouchableOpacity
        onPress={handlePress}
        className={` rounded-lg text-white text-base ${
          Platform.OS === "android" && "px-2 py-1 justify-center bg-[#474747]"
        }`}
      >
        {Platform.OS === "android" && (
          <Text className="px-2 py-1 text-white bg-[#474747]">
            {date.toLocaleDateString()}
          </Text>
        )}

        {Platform.OS === "android" && show && (
          <DateTimePicker
            value={date}
            mode="date"
            display="default"
            onChange={onChangeDate}
            accentColor="#f49b33"
            textColor="#f49b33"
            minimumDate={new Date()}
            maximumDate={new Date(new Date().setDate(new Date().getDate() + 7))}
          />
        )}
        {Platform.OS === "ios" && (
          <DateTimePicker
            value={date}
            mode="date"
            display="default"
            onChange={onChangeDate}
            accentColor="#f49b33"
            textColor="#f49b33"
            minimumDate={new Date()}
            maximumDate={new Date(new Date().setDate(new Date().getDate() + 7))}
          />
        )}
      </TouchableOpacity>
    </View>
  );
};

export default DatePickerComponent;
