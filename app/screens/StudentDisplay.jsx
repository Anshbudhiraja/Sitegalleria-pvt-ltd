import React,{ useEffect,useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Linking,
  TextInput,
  Modal,
} from "react-native";
import { Picker } from '@react-native-picker/picker';
import { useFocusEffect } from "@react-navigation/native";
import { getStudents, saveStudent } from "../utils/asyncStorage";
import {data} from "../utils/statesAndCities"
const ITEMS_PER_PAGE = 3;
const StudentsList = () => {
    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [editModal, setEditModal] = useState(false);
    const [editObj, setEditObj] = useState(null);
    const [cities,setCities] = useState([])
    useEffect(() => {
        if (!editObj || !editObj.state) {
            setCities([]);
            return;
        }
        const existing = data.find(item => item.state === editObj.state);
        setCities(existing?.cities || []);
    }, [editObj?.state]);
    useFocusEffect(
      React.useCallback(() => {
        handleLoad();
      }, [])
    );
    const handleLoad = async() => {
        const result = await getStudents("Students")
        if(!result.valid){
           console.log(result.error)
           return Alert.alert("Error Occured!","Error Occured in fetching the students")
        }
        setStudents(result?.data || []);
    }
    const handleDelete = (id) => {
    Alert.alert(
      "Delete Student",
      "Are you sure you want to delete this student?",
      [
        { text: "Cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            const updated = students.filter(item => item.id !== id);
            await saveStudent(updated, "Students");
            setStudents(updated);
          },
        },
      ]
    );
  };
   const handleCall = (mobile) => {
    Linking.openURL(`tel:${mobile}`);
  };
  const filteredData = students.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.email.toLowerCase().includes(search.toLowerCase()) ||
    item.mobile.includes(search)
  );
  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const paginatedData = filteredData.slice((page - 1) * ITEMS_PER_PAGE,page * ITEMS_PER_PAGE);
  const openEditModal = (student) => {
    setEditObj({ ...student });
    setEditModal(true);
  };
  const handleUpdate = async () => {
    const updatedList = students.map(item =>item.id === editObj.id ? editObj : item);
    await saveStudent(updatedList, "Students");
    setStudents(updatedList);
    setEditModal(false);
  };
  const handleChange = (key, value) => {
  setEditObj(prev => ({...prev,[key]: value,}));
};
  const renderItem = ({ item }) => (
  <View style={styles.card}>
    <Text style={styles.name}>{item.name}</Text>
    <Text style={styles.row}><Text style={styles.label}>Email:</Text> {item.email}</Text>
    <Text style={styles.row}><Text style={styles.label}>Mobile:</Text> {item.mobile}</Text>
    <Text style={styles.row}><Text style={styles.label}>Father:</Text> {item.fatherName}</Text>
    <Text style={styles.row}><Text style={styles.label}>Address:</Text> {item.address}</Text>
    <Text style={styles.row}><Text style={styles.label}>Location:</Text> {item.city}, {item.state}</Text>
    <Text style={styles.row}><Text style={styles.label}>School:</Text> {item.schoolName}</Text>

    <View style={styles.actions}>
      <TouchableOpacity style={[styles.btn, styles.callBtn]} onPress={() => handleCall(item.mobile)}>
        <Text style={styles.btnText}>Call</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, styles.editBtn]} onPress={() => openEditModal(item)}>
        <Text style={styles.btnText}>Edit</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, styles.deleteBtn]} onPress={() => handleDelete(item.id)}>
        <Text style={styles.btnText}>Delete</Text>
      </TouchableOpacity>
    </View>
  </View>
);
  return (
    <View style={styles.container}>
    <Text style={styles.header}>📚 Student Leads</Text>
    <TextInput
      placeholder="Search by name, email or mobile"
      style={styles.search}
      value={search}
      onChangeText={(text) => {
        setSearch(text);
        setPage(1);
      }}
    />

    <FlatList
      data={paginatedData}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderItem}
      ListEmptyComponent={<Text style={styles.empty}>No records found</Text>}
    />

    {totalPages > 1 && (
      <View style={styles.pagination}>
        <TouchableOpacity disabled={page === 1} onPress={() => setPage(page - 1)}>
          <Text style={styles.pageBtn}>Prev</Text>
        </TouchableOpacity>

        <Text>{page} / {totalPages}</Text>

        <TouchableOpacity disabled={page === totalPages} onPress={() => setPage(page + 1)}>
          <Text style={styles.pageBtn}>Next</Text>
        </TouchableOpacity>
      </View>
    )}

    <Modal visible={editModal} animationType="slide">
      <View style={styles.modal}>
        <Text style={styles.modalTitle}>Edit Student</Text>

        <TextInput style={styles.input} value={editObj?.name} onChangeText={t => setEditObj({ ...editObj, name: t })} />
        <TextInput style={styles.input} value={editObj?.email} onChangeText={t => setEditObj({ ...editObj, email: t })} />
        <TextInput style={styles.input} value={editObj?.mobile} onChangeText={t => setEditObj({ ...editObj, mobile: t })} />
        <TextInput style={styles.input} value={editObj?.fatherName} onChangeText={t => setEditObj({ ...editObj, fatherName: t })} />
        <TextInput style={styles.input} value={editObj?.schoolName} onChangeText={t => setEditObj({ ...editObj, schoolName: t })} />
        <TextInput style={styles.input} value={editObj?.address} onChangeText={t => setEditObj({ ...editObj, address: t })} />

        <View style={styles.pickerWrapper}>
        <Picker
            style={styles.picker}
            selectedValue={editObj?.state}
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

        {editObj?.state !== "" && cities.length > 0 && (
        <View style={styles.pickerWrapper}>
            <Picker
            style={styles.picker}
            selectedValue={editObj?.city}
            onValueChange={(value) => handleChange("city", value)}
            >
            <Picker.Item label="Select City" value="" />
            {cities.map(city => (
                <Picker.Item key={city} label={city} value={city} />
            ))}
            </Picker>
        </View>
        )}

        <TouchableOpacity style={styles.saveBtn} onPress={handleUpdate}>
          <Text style={styles.btnText}>Update</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setEditModal(false)}>
          <Text style={{ textAlign: "center", marginTop: 10 }}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  </View>
  );
};

export default StudentsList;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    padding: 16,
  },
  header: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    marginVertical: 10,
    color: "#1F2937",
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 14,
    marginBottom: 14,
    elevation: 3,
  },

  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 6,
  },

  row: {
    fontSize: 14,
    color: "#374151",
    marginBottom: 3,
  },

  label: {
    fontWeight: "600",
    color: "#1F2937",
  },

  actions: {
    flexDirection: "row",
    marginTop: 10,
    justifyContent: "space-between",
  },

  btn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    marginHorizontal: 4,
    alignItems: "center",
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

  btnText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 13,
  },

  callBtn: {
    backgroundColor: "#16A34A",
  },

  editBtn: {
    backgroundColor: "#2563EB",
  },

  deleteBtn: {
    backgroundColor: "#DC2626",
  },

  empty: {
    textAlign: "center",
    color: "#6B7280",
    marginTop: 50,
    fontSize: 16,
  },
  search: {
  backgroundColor: "#fff",
  borderRadius: 10,
  padding: 12,
  marginBottom: 10,
  borderWidth: 1,
  borderColor: "#D1D5DB",
},

pagination: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: 10,
},

pageBtn: {
  color: "#2563EB",
  fontWeight: "600",
},

modal: {
  flex: 1,
  padding: 20,
  backgroundColor: "#fff",
},

modalTitle: {
  fontSize: 20,
  fontWeight: "700",
  marginBottom: 10,
},

input: {
  borderWidth: 1,
  borderColor: "#D1D5DB",
  borderRadius: 10,
  padding: 12,
  marginBottom: 10,
},

saveBtn: {
  backgroundColor: "#2563EB",
  padding: 14,
  borderRadius: 10,
  alignItems: "center",
},
});

