import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  SafeAreaView,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from "react-native";
import { useRef } from "react";
import {getStudents,saveStudent} from "../utils/asyncStorage"
import { Picker } from '@react-native-picker/picker';
import {data} from "../utils/statesAndCities"
import { useFocusEffect } from "@react-navigation/native";
const StudentForm = ({ navigation }) => {
    const [obj,setObj] = useState({
        name:"",
        email:"",
        fatherName:"",
        mobile:"",
        address:"",
        city:"",
        state:"",
        schoolName:"",
    })
    const [cities,setCities] = useState([])
    const scrollRef = useRef(null);

    const inputRefs = {
      name: useRef(null),
      email: useRef(null),
      mobile: useRef(null),
      fatherName: useRef(null),
      schoolName: useRef(null),
      address: useRef(null),
    };
    useFocusEffect(
      React.useCallback(() => {
      const timeout = setTimeout(() => {
        inputRefs.name.current?.focus();
      }, 300);

      return () => clearTimeout(timeout);
      }, [])
    );
    useEffect(() => {
        if (obj.state) {
            const existing = data.find(item => item.state === obj.state);
            setCities(existing?.cities || []);
        } else {
            setCities([]);
        }
    }, [obj.state]);
    const handleChange = (name,value) => {
        setObj(prev => ({...prev,[name]: value,}));
    } 
    const scrollToInput = (ref) => {
      ref?.current?.measureLayout(scrollRef.current,(x, y) => {
        scrollRef.current.scrollTo({ y: y - 20, animated: true });
      },() => {});
    };
    const nameRegex = /^[A-Za-z ]{2,50}$/;
    const mobileRegex = /^[6-9]\d{9}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const handleAddStudent = async() => {
        if (!obj.name.trim()) return Alert.alert("Field required", "Student Name is required");
        if (!nameRegex.test(obj.name.trim())) return Alert.alert("Invalid Name", "Name should contain only letters");
        if (!obj.email.trim()) return Alert.alert("Field required", "Student Email is required");
        if (!emailRegex.test(obj.email.trim())) return Alert.alert("Invalid Email", "Enter a valid email address");
        if (!obj.fatherName.trim()) return Alert.alert("Field required", "Father's Name is required");
        if (!nameRegex.test(obj.fatherName.trim())) return Alert.alert("Invalid Name", "Father's name should contain only letters");
        if (!obj.mobile.trim()) return Alert.alert("Field required", "Mobile No is required");
        if (!mobileRegex.test(obj.mobile.trim())) return Alert.alert("Invalid Mobile", "Enter a valid 10-digit mobile number");
        if (!obj.address.trim()) return Alert.alert("Field required", "Address is required");
        if (!obj.state) return Alert.alert("Field required", "State is required");
        if (!obj.city) return Alert.alert("Field required", "City is required");
        if (!obj.schoolName.trim()) return Alert.alert("Field required", "School Name is required");
 
        const response = await getStudents("Students")
        if(!response.valid) {
            Alert.alert("Error Occured!","Some Error is occured in saving student")
            console.log(response?.error)
        }
        if(response?.data?.length){
            const existing = response?.data?.find((record)=>record?.email?.trim()?.toLowerCase() === obj.email?.trim()?.toLowerCase())
            if(existing) return Alert.alert("Duplicate Record","Student with this email already exists")
        }
        
        const lastId = response.data.length ? response.data[response.data.length - 1].id : 0;
        const newObj = { ...obj, id: lastId + 1 };
        const updatedArray = [...response.data, newObj];
        const result = await saveStudent(updatedArray,"Students")
        if(!result?.valid){
            Alert.alert("Error Occured!","Some Error is occured in saving student")
            console.log(response?.error)
        }
        Alert.alert("Saved",result?.message)
        setObj({
        name:"",
        email:"",
        fatherName:"",
        mobile:"",
        address:"",
        city:"",
        state:"",
        schoolName:"",
    })
    }
    
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
    >
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={{ paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
      <Text style={styles.header}>📚 Add Student</Text>

       <View style={styles.form}>
        <TextInput 
          ref={inputRefs.name}
          placeholder="Student Name"
          style={styles.input}
          returnKeyType="next"
          onFocus={() => scrollToInput(inputRefs.name)}
          onSubmitEditing={() => inputRefs.email.current.focus()}
          value={obj.name}
          onChangeText={(text)=>handleChange("name",text)}
        />
        <TextInput 
          placeholder="Student Email"
          ref={inputRefs.email}
          returnKeyType="next"
          onFocus={() => scrollToInput(inputRefs.email)}
          onSubmitEditing={() => inputRefs.mobile.current.focus()}
          style={styles.input}
          value={obj.email}
          onChangeText={(text)=>handleChange("email",text)}
        />
        <TextInput
          ref={inputRefs.mobile}
          placeholder="Mobile No"
          returnKeyType="next"
          onFocus={() => scrollToInput(inputRefs.mobile)}
          onSubmitEditing={() => inputRefs.fatherName.current.focus()}
          style={styles.input}
          keyboardType="numeric"
          value={obj.mobile}
          onChangeText={(text)=>handleChange("mobile",text)}
        />
        <TextInput 
          ref={inputRefs.fatherName}
          returnKeyType="next"
          onFocus={() => scrollToInput(inputRefs.fatherName)}
          onSubmitEditing={() => inputRefs.schoolName.current.focus()}
          placeholder="Father's Name"
          style={styles.input}
          value={obj.fatherName}
          onChangeText={(text)=>handleChange("fatherName",text)}
        />
        <TextInput 
          ref={inputRefs.schoolName}
          returnKeyType="next"
          onFocus={() => scrollToInput(inputRefs.schoolName)}
          onSubmitEditing={() => inputRefs.address.current.focus()}
          placeholder="School Name"
          style={styles.input}
          value={obj.schoolName}
          onChangeText={(text)=>handleChange("schoolName",text)}
        />
        <TextInput 
          ref={inputRefs.address}
          returnKeyType="done"
          multiline
          onFocus={() => scrollToInput(inputRefs.address)}
          placeholder="Address"
          style={styles.input}
          value={obj.address}
          onChangeText={(text)=>handleChange("address",text)}
        />
        <View style={styles.pickerWrapper}>
        <Picker
            style={styles.picker}
            selectedValue={obj.state}
            onValueChange={(value) => {
            handleChange("state", value);
            handleChange("city", "");
            }}
        >
            <Picker.Item label="Select State" value="" />
            {data.map(item => (
            <Picker.Item key={item.state} label={item.state} value={item.state} />
            ))}
        </Picker>
        </View>
        {obj.state !== "" && cities.length > 0 && (
        <View style={styles.pickerWrapper}>
            <Picker
            style={styles.picker}
            selectedValue={obj.city}
            onValueChange={(value) => handleChange("city", value)}
            >
            <Picker.Item label="Select City" value="" />
            {cities.map(city => (
                <Picker.Item key={city} label={city} value={city} />
            ))}
            </Picker>
        </View>
        )}

        <TouchableOpacity style={styles.addButton} onPress={handleAddStudent}>
            <Text style={styles.btnText}>Add Student Lead</Text>
        </TouchableOpacity>
      </View>
      </ScrollView>
    </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default StudentForm;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F4F7",
  },

  header: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    marginVertical: 10,
    color: "#1F2937",
  },

  form: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 14,
    elevation: 3,
  },

  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 12,
    backgroundColor: "#FFFFFF",
    fontSize: 15,
    color: "#111827",
  },

  pickerWrapper: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    marginBottom: 12,
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
  },

  picker: {
    height: 52,
    color: "#111827",
  },

  addButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 10,
    alignItems: "center",
  },

  btnText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
