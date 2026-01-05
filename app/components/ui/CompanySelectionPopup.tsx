import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { Modal, Pressable, ScrollView, Text, View } from "react-native";

interface Props {
  visible: boolean;
  onClose: () => void;
  quotationCompanies: string[];
  invoiceCompanies: string[];
  onSelectQuotation: (company: string) => void;
  onSelectInvoice: (company: string) => void;
}

const CompanySelectionModal: React.FC<Props> = ({
  visible,
  onClose,
  quotationCompanies,
  invoiceCompanies,
  onSelectQuotation,
  onSelectInvoice,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View className="flex-1 bg-black/40 justify-center items-center px-4">
        <View className="w-full bg-white rounded-3xl p-6 shadow-xl">

          {/* Title */}
          <Text className="text-xl font-bold text-gray-900 mb-1">
            Select Company
          </Text>
          <Text className="text-xs text-gray-500 mb-5">
            Choose a company for quotation or invoice
          </Text>

          <ScrollView
            style={{ maxHeight: 350 }}
            showsVerticalScrollIndicator={false}
          >
            {/* QUOTATION SECTION */}
            {quotationCompanies.length > 0 && (
              <>
                <Text className="text-sm font-bold text-gray-700 mb-2">
                  Quotation Companies
                </Text>

                {quotationCompanies.map((c, i) => (
                  <Pressable
                    key={i}
                    onPress={() => {
                      onClose();
                      onSelectQuotation(c);
                    }}
                    className="flex-row items-center justify-between p-3 rounded-xl border border-gray-200 mb-2 active:bg-gray-100"
                  >
                    <Text className="text-gray-800 font-medium">{c}</Text>
                    <MaterialIcons
                      name="chevron-right"
                      size={20}
                      color="#6B7280"
                    />
                  </Pressable>
                ))}

                <View className="h-[1px] bg-gray-200 my-4" />
              </>
            )}

            {/* INVOICE SECTION */}
            {invoiceCompanies.length > 0 && (
              <>
                <Text className="text-sm font-bold text-gray-700 mb-2">
                  Invoice Companies
                </Text>

                {invoiceCompanies.map((c, i) => (
                  <Pressable
                    key={i}
                    onPress={() => {
                      onClose();
                      onSelectInvoice(c);
                    }}
                    className="flex-row items-center justify-between p-3 rounded-xl border border-gray-200 mb-2 active:bg-gray-100"
                  >
                    <Text className="text-gray-800 font-medium">{c}</Text>
                    <MaterialIcons
                      name="chevron-right"
                      size={20}
                      color="#6B7280"
                    />
                  </Pressable>
                ))}
              </>
            )}

            {/* EMPTY STATE */}
            {quotationCompanies.length === 0 &&
              invoiceCompanies.length === 0 && (
                <View className="items-center justify-center py-6">
                  <MaterialIcons
                    name="info-outline"
                    size={30}
                    color="#9CA3AF"
                  />
                  <Text className="text-gray-500 mt-2">
                    No companies available
                  </Text>
                </View>
              )}
          </ScrollView>

          {/* Footer Close Button */}
          <Pressable
            onPress={onClose}
            className="mt-4 bg-red-100 rounded-xl py-3"
          >
            <Text className="text-red-500 text-center font-semibold">
              Close
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

export default CompanySelectionModal;
