import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TextInput, Alert, TouchableOpacity, Modal, Pressable } from 'react-native';
import { Typography } from '../components/Typography';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useMockData } from '../context/MockDataContext';
import { spacing, useTheme } from '../theme/theme';
import { differenceInMinutes } from 'date-fns';
import { WaitlistEntry } from '../types';

export const WaitlistScreen = () => {
  const { floors, tables, waitlist, addWaitlistEntry, seatWaitlistEntry } = useMockData();
  const { colors } = useTheme();
  
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [partySize, setPartySize] = useState('2');
  const [type, setType] = useState<'walk-in' | 'reservation'>('walk-in');
  
  // Custom Seated Popup State
  const [seatedDetails, setSeatedDetails] = useState<{
    customerName: string;
    phoneNumber: string;
    partySize: number;
    guestType: string;
    tableNumber: number;
    floorName: string;
    timeOfSeating: string;
  } | null>(null);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (seatedDetails) {
      timeout = setTimeout(() => {
        setSeatedDetails(null);
      }, 5000);
    }
    return () => clearTimeout(timeout);
  }, [seatedDetails]);

  const handleAdd = () => {
    const cleanPhone = phoneNumber.replace(/\D/g, ''); // strip out non-digits
    if (!name.trim() || !partySize || cleanPhone.length < 10) {
      Alert.alert('Invalid Input', 'Please provide a valid name and a phone number with at least 10 digits.');
      return;
    }
    
    addWaitlistEntry({
      name,
      phoneNumber: cleanPhone,
      partySize: parseInt(partySize, 10),
      type,
    });
    
    setName('');
    setPhoneNumber('');
    setPartySize('2');
  };

  const handleSeatNow = (entry: WaitlistEntry) => {
    const availableTables = tables.filter(t => t.status === 'available' && t.capacity >= entry.partySize);
    
    if (availableTables.length === 0) {
      Alert.alert('No Tables Available', `There are no available tables that can seat ${entry.partySize} people.`);
      return;
    }
    
    availableTables.sort((a, b) => a.capacity - b.capacity);
    const bestTable = availableTables[0];
    
    seatWaitlistEntry(entry.id, bestTable.id);
    
    const floor = floors.find(f => f.id === bestTable.floorId);
    
    setSeatedDetails({
      customerName: entry.name,
      phoneNumber: entry.phoneNumber,
      partySize: entry.partySize,
      guestType: entry.type === 'walk-in' ? 'Walk-in' : 'Reservation',
      tableNumber: bestTable.number,
      floorName: floor ? floor.name : 'Unknown Floor',
      timeOfSeating: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  };

  const WaitlistCard = ({ entry }: { entry: WaitlistEntry }) => {
    const [waitTime, setWaitTime] = useState(0);

    useEffect(() => {
      setWaitTime(differenceInMinutes(Date.now(), entry.addedAt));
      const interval = setInterval(() => {
        setWaitTime(differenceInMinutes(Date.now(), entry.addedAt));
      }, 60000);
      return () => clearInterval(interval);
    }, [entry.addedAt]);

    return (
      <Card style={styles.waitlistCard}>
        <View style={styles.entryInfo}>
          <Typography variant="h3">{entry.name}</Typography>
          <View style={styles.entryDetails}>
            <Typography variant="caption" color="muted">Party of {entry.partySize}</Typography>
            <Typography variant="caption" color="muted"> • </Typography>
            <Typography variant="caption" color="muted">{entry.phoneNumber}</Typography>
            <Typography variant="caption" color="muted"> • </Typography>
            <Typography variant="caption" color={entry.type === 'reservation' ? 'primary' : 'muted'}>
              {entry.type === 'reservation' ? 'Reservation' : 'Walk-in'}
            </Typography>
            <Typography variant="caption" color="muted"> • </Typography>
            <Typography variant="caption" color={waitTime > 30 ? 'danger' : 'muted'}>
              Waiting {waitTime}m
            </Typography>
          </View>
        </View>
        <Button 
          title="Seat Now" 
          onPress={() => handleSeatNow(entry)} 
          style={styles.seatButton}
        />
      </Card>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Add Guest Form */}
      <View style={[styles.formContainer, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <Typography variant="h2" style={styles.formTitle}>Add to Waitlist</Typography>
        
        <View style={styles.inputGroup}>
          <Typography variant="caption" color="muted" style={styles.label}>Guest Name</Typography>
          <TextInput
            style={[styles.input, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text }]}
            placeholder="Enter full name"
            placeholderTextColor={colors.textMuted}
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.inputGroup}>
          <Typography variant="caption" color="muted" style={styles.label}>Phone Number</Typography>
          <TextInput
            style={[styles.input, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text }]}
            placeholder="e.g. 5551234567"
            placeholderTextColor={colors.textMuted}
            keyboardType="phone-pad"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
          />
        </View>

        <View style={styles.inputGroup}>
          <Typography variant="caption" color="muted" style={styles.label}>Party Size</Typography>
          <TextInput
            style={[styles.input, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text }]}
            placeholder="Number of guests"
            placeholderTextColor={colors.textMuted}
            keyboardType="number-pad"
            value={partySize}
            onChangeText={setPartySize}
          />
        </View>
        
        <Typography variant="caption" color="muted" style={styles.label}>Guest Type</Typography>
        <View style={styles.typeRow}>
          <TouchableOpacity 
            style={[
              styles.typeButton, 
              { borderColor: colors.border, backgroundColor: colors.background },
              type === 'walk-in' && [styles.typeButtonActive, { borderColor: colors.primary, backgroundColor: colors.primary + '20' }]
            ]}
            onPress={() => setType('walk-in')}
            activeOpacity={0.8}
          >
            <Typography color={type === 'walk-in' ? 'text' : 'muted'} style={type === 'walk-in' ? styles.typeButtonTextActive : {}}>
              Walk-in
            </Typography>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[
              styles.typeButton, 
              { borderColor: colors.border, backgroundColor: colors.background },
              type === 'reservation' && [styles.typeButtonActive, { borderColor: colors.primary, backgroundColor: colors.primary + '20' }]
            ]}
            onPress={() => setType('reservation')}
            activeOpacity={0.8}
          >
            <Typography color={type === 'reservation' ? 'text' : 'muted'} style={type === 'reservation' ? styles.typeButtonTextActive : {}}>
              Reservation
            </Typography>
          </TouchableOpacity>
        </View>
        
        <Button title="Add to Waitlist" onPress={handleAdd} style={styles.addBtn} />
      </View>

      <Typography variant="h3" style={styles.listTitle}>Currently Waiting ({waitlist.length})</Typography>
      
      <ScrollView contentContainerStyle={styles.listContainer}>
        {waitlist.length === 0 ? (
          <View style={styles.emptyState}>
            <Typography color="muted">No guests currently waiting.</Typography>
          </View>
        ) : (
          waitlist.map(entry => (
            <WaitlistCard key={entry.id} entry={entry} />
          ))
        )}
      </ScrollView>

      {/* Table Assignment Success Modal */}
      <Modal
        visible={!!seatedDetails}
        transparent
        animationType="fade"
        onRequestClose={() => setSeatedDetails(null)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setSeatedDetails(null)}>
          <Pressable style={[styles.successModalContent, { backgroundColor: colors.surface, borderColor: colors.status.available }]} onPress={(e) => e.stopPropagation()}>
            <View style={[styles.successHeader, { backgroundColor: colors.status.available + '30', borderBottomColor: colors.status.available }]}>
              <Typography variant="h2" color="#ffffff">Customer Seated</Typography>
            </View>
            
            <View style={styles.successBody}>
              <View style={styles.detailRow}>
                <Typography variant="body" color="muted">Customer</Typography>
                <Typography variant="body" style={styles.boldText}>{seatedDetails?.customerName}</Typography>
              </View>
              <View style={styles.detailRow}>
                <Typography variant="body" color="muted">Phone</Typography>
                <Typography variant="body" style={styles.boldText}>{seatedDetails?.phoneNumber}</Typography>
              </View>
              <View style={styles.detailRow}>
                <Typography variant="body" color="muted">Details</Typography>
                <Typography variant="body" style={styles.boldText}>Party of {seatedDetails?.partySize} • {seatedDetails?.guestType}</Typography>
              </View>
              
              <View style={[styles.successDivider, { backgroundColor: colors.border }]} />

              <View style={styles.detailRow}>
                <Typography variant="body" color="muted">Assigned Table</Typography>
                <Typography variant="h3" color="primary">Table {seatedDetails?.tableNumber}</Typography>
              </View>
              <View style={styles.detailRow}>
                <Typography variant="body" color="muted">Floor</Typography>
                <Typography variant="body" style={styles.boldText}>{seatedDetails?.floorName}</Typography>
              </View>
              <View style={styles.detailRow}>
                <Typography variant="body" color="muted">Time</Typography>
                <Typography variant="body" style={styles.boldText}>{seatedDetails?.timeOfSeating}</Typography>
              </View>
            </View>

            <TouchableOpacity style={[styles.successCloseBtn, { borderTopColor: colors.border }]} onPress={() => setSeatedDetails(null)}>
              <Typography variant="body" color="text">Close</Typography>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  formContainer: {
    padding: spacing.lg,
    borderBottomWidth: 1,
  },
  formTitle: {
    marginBottom: spacing.lg,
  },
  inputGroup: {
    marginBottom: spacing.md,
  },
  label: {
    marginBottom: spacing.xs,
    marginLeft: spacing.xs,
  },
  input: {
    borderWidth: 1,
    padding: spacing.md,
    borderRadius: 8,
    fontSize: 16,
  },
  typeRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  typeButton: {
    flex: 1,
    paddingVertical: spacing.md,
    borderWidth: 2,
    borderRadius: 8,
    alignItems: 'center',
  },
  typeButtonActive: {
    // dynamically applied
  },
  typeButtonTextActive: {
    fontWeight: 'bold',
  },
  addBtn: {
    marginTop: spacing.sm,
  },
  listTitle: {
    padding: spacing.md,
    paddingBottom: 0,
    marginTop: spacing.md,
  },
  listContainer: {
    padding: spacing.md,
    paddingTop: spacing.sm,
    gap: spacing.sm,
  },
  waitlistCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  entryInfo: {
    flex: 1,
  },
  entryDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  seatButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginLeft: spacing.md,
  },
  emptyState: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  // Success Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  successModalContent: {
    borderRadius: 16,
    width: '100%',
    maxWidth: 380,
    borderWidth: 2,
    overflow: 'hidden',
  },
  successHeader: {
    padding: spacing.lg,
    alignItems: 'center',
    borderBottomWidth: 1,
  },
  successBody: {
    padding: spacing.lg,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  boldText: {
    fontWeight: 'bold',
  },
  successDivider: {
    height: 1,
    marginVertical: spacing.md,
  },
  successCloseBtn: {
    padding: spacing.md,
    alignItems: 'center',
    borderTopWidth: 1,
  }
});
