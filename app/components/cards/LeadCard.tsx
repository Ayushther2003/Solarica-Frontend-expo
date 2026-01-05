import { FileText, MapPin, User } from "lucide-react-native";
import { Text, View } from "react-native";

export interface Lead {
  id: string;
  companyName: string;
  initials: string;
  initialsColor: string;
  location: string;
  status: string;
  statusColor: string;
  contactName: string;
  source: string;
  sourceIcon: "globe" | "user" | "briefcase";
}

const renderSourceIcon = (icon: string) => {
  switch (icon) {
    case "globe":
      return <View className="w-4 h-4 rounded-full bg-blue-500" />;
    case "user":
      return <User size={16} color="#6B7280" />;
    case "briefcase":
      return <FileText size={16} color="#6B7280" />;
    default:
      return null;
  }
};

export default function LeadCard({ lead }: { lead: Lead }) {
  return (
    <View
      className="bg-white rounded-2xl p-5 mb-4 shadow-m border border-slate-300"
      style={{
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
      }}
    >
      <View className="flex-row items-start justify-between mb-4">
        <View className="flex-row items-center flex-1">
          <View
            className={`w-14 h-14 rounded-xl ${lead.initialsColor} items-center justify-center mr-3`}
          >
            <Text className="text-lg font-bold text-gray-700">
              {lead.initials}
            </Text>
          </View>

          <View className="flex-1">
            <Text className="text-lg font-bold text-gray-900 mb-1">
              {lead.companyName}
            </Text>
            <View className="flex-row items-center">
              <MapPin size={14} color="#9CA3AF" />
              <Text className="text-sm text-gray-500 ml-1">
                {lead.location}
              </Text>
            </View>
          </View>
        </View>

        <View className={`px-3 py-1.5 rounded-lg ${lead.statusColor}`}>
          <Text className="text-xs font-bold uppercase">{lead.status}</Text>
        </View>
      </View>

      <View className="flex-row items-center justify-between mb-4">
        <View className="flex-1">
          <Text className="text-xs font-semibold text-gray-400 uppercase mb-1">
            Contact
          </Text>
          <View className="flex-row items-center">
            <User size={14} color="#6B7280" />
            <Text className="text-sm font-semibold text-gray-900 ml-1.5">
              {lead.contactName}
            </Text>
          </View>
        </View>

        <View className="flex-1">
          <Text className="text-xs font-semibold text-gray-400 uppercase mb-1">
            Source
          </Text>
          <View className="flex-row items-center">
            {renderSourceIcon(lead.sourceIcon)}
            <Text className="text-sm font-semibold text-gray-900 ml-1.5">
              {lead.source}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}
