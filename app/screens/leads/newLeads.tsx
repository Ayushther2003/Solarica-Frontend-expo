import BottomActions from '@/app/components/Buttons/BottomActions';
import DropdownField from '@/app/components/input/DropdownField';
import FormInput from '@/app/components/input/FormInput';
import NotesInput from '@/app/components/input/NotesInput';
import SectionHeader from '@/app/components/ui/SectionHeader';
import { useAppDispatch } from '@/app/store/hooks';
import { createLead } from '@/app/store/slices/leadsSlice';
import { useRouter } from 'expo-router';
import { ArrowLeft, Building2, Mail, Phone, User } from 'lucide-react-native';
import React, { useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function NewLeadScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState("");
  const [source, setSource] = useState("");

  const handleCreateLead = async () => {
    if (!companyName) {
      Alert.alert("Validation", "Company name is required");
      return;
    }

    const payload = {
  name: contactPerson,          // backend expects `name`
  company: companyName,         // backend expects `company`
  email: emailAddress,
  phone: phoneNumber,
  status: "New",
  source: "App",
  estimatedValue: 0,            // send default if not used
  notes: notes || "",
};


    try {
      const res = await dispatch(createLead(payload)).unwrap();

      Alert.alert("Success", "Lead created successfully");
      router.back();
    } catch (err: any) {
      Alert.alert("Failed", err || "Unable to create lead");
    }
  };

  return (
    <SafeAreaView edges={[]} className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-4 py-4 border-b border-gray-100">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-3">
            <TouchableOpacity onPress={() => router.back()}>
              <ArrowLeft size={24} color="#1F2937" />
            </TouchableOpacity>
            <View>
              <Text className="text-2xl font-bold text-gray-900">New Lead</Text>
              <Text className="text-sm text-gray-400 mt-0.5">
                Create a new opportunity
              </Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={() => {
              setCompanyName("");
              setContactPerson("");
              setEmailAddress("");
              setPhoneNumber("");
              setNotes("");
            }}
          >
            <Text className="text-base text-gray-400 font-medium">Reset</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1">
        <View className="mt-6 px-4">
          <SectionHeader title="Company Information" />

          <FormInput
            label="Company Name *"
            value={companyName}
            onChangeText={setCompanyName}
            placeholder="Apex Solar Solutions"
            icon={Building2}
          />

          <View className="flex-row gap-3 mb-4">
            <DropdownField
              label="Status"
              value={status}
              onChange={setStatus}
            />
            <DropdownField
              label="Source"
              value={source}
              onChange={setSource}
            />
          </View>
        </View>

        <View className="mt-6 px-4">
          <SectionHeader title="Primary Contact" />

          <FormInput
            label="Contact Person"
            value={contactPerson}
            onChangeText={setContactPerson}
            placeholder="Full Name"
            icon={User}
          />

          <FormInput
            label="Email Address"
            value={emailAddress}
            onChangeText={setEmailAddress}
            placeholder="name@company.com"
            icon={Mail}
            keyboardType="email-address"
          />

          <FormInput
            label="Phone Number"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            placeholder="(555) 000-0000"
            icon={Phone}
            keyboardType="phone-pad"
          />
        </View>

        <View className="mt-6 px-4 pb-32">
          <SectionHeader title="Additional Info" />
          <NotesInput value={notes} onChangeText={setNotes} />
        </View>
      </ScrollView>

      {/* Bottom Action Buttons */}
      <BottomActions
        onSave={() => console.log("Save Draft")}
        onPress={handleCreateLead}
        label="Create Lead"
      />
    </SafeAreaView>
  );
}
