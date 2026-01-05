import { Text, TextInput, View } from "react-native";

type SummaryCardProps = {
  netAmount?: number;
  cgst?: number;
  sgst?: number;

  cashDiscount: string;
  setCashDiscount: (val: string) => void;

  roundOff: string;
  setRoundOff: (val: string) => void;

  onSave: () => void;
  onPrint: () => void;
  onEmail: () => void;
};

type RowProps = {
  label: string;
  value?: number;
  input?: {
    value: string;
    onChange: (txt: string) => void;
  };
};

const SummaryCard = ({
  netAmount = 0,
  cgst = 0,
  sgst = 0,

  cashDiscount,
  setCashDiscount,

  roundOff,
  setRoundOff,

  onSave,
  onPrint,
  onEmail,
}: SummaryCardProps) => {
  const parsedDiscount = Number(cashDiscount) || 0;
  const parsedRoundOff = Number(roundOff) || 0;

  const grandTotal =
    netAmount - parsedDiscount + cgst + sgst + parsedRoundOff;

  const Row = ({ label, value, input }: RowProps) => (
    <View className="flex-row justify-between items-center py-2">
      <Text className="text-gray-600 font-semibold">{label}</Text>

      {input ? (
        <TextInput
          value={input.value}
          onChangeText={input.onChange}
          keyboardType="numeric"
          className="w-16 h-12 rounded-xl border bg-gray-100 text-center"
        />
      ) : (
        <Text className="text-gray-800 font-semibold">
          ₹ {value?.toFixed(2) ?? "0.00"}
        </Text>
      )}
    </View>
  );

  return (
    <View className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm mt-4 mb-10">
      <Row label="NET AMOUNT" value={netAmount} />

      <Row
        label="CASH DISCOUNT"
        input={{
          value: cashDiscount,
          onChange: setCashDiscount,
        }}
      />

      <Row label="CGST (9%)" value={cgst} />
      <Row label="SGST (9%)" value={sgst} />

      <Row
        label="ROUND OFF"
        input={{
          value: roundOff,
          onChange: setRoundOff,
        }}
      />

      <View className="h-[1px] bg-gray-200 my-3" />

      <View className="flex-row items-center justify-between">
  <View className="w-12 h-12 rounded-xl bg-primary justify-center items-center">
    <Text className="text-white text-xl">💰</Text>
  </View>

  <View className="items-end">
    <Text className="text-black text-xs font-semibold tracking-wider">
      GRAND TOTAL PAYABLE
    </Text>

    <Text className="text-black font-bold text-2xl">
      ₹ {grandTotal.toFixed(2)}
    </Text>
  </View>
</View>

    </View>
  );
};

export default SummaryCard;
