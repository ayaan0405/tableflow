import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Modal, TouchableOpacity, Alert, TextInput, Pressable } from 'react-native';
import { Typography } from '../components/Typography';
import { StatCard } from '../components/StatCard';
import { TableCard } from '../components/TableCard';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { AnalyticsScreen } from './AnalyticsScreen'; // Import the screen logic directly
import { useMockData } from '../context/MockDataContext';
import { Ionicons } from '@expo/vector-icons';
import { useResponsiveLayout } from '../hooks/useResponsiveLayout';
import { spacing, useTheme } from '../theme/theme';
import { Table, TableStatus } from '../types';

export const FloorScreen = () => {
  const { floors, tables, waitlist, updateTableStatus, addTable, deleteTable, addFloor } = useMockData();
  const { numColumns } = useResponsiveLayout();
  const { colors } = useTheme();
  
  // Modals state
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);
  const [isTableManagerOpen, setIsTableManagerOpen] = useState(false);
  
  // Floor State
  const [selectedFloorId, setSelectedFloorId] = useState<string>(floors[0]?.id || 'f1');
  const [isFloorManagerOpen, setIsFloorManagerOpen] = useState(false);
  const [newFloorName, setNewFloorName] = useState('');
  
  // View State (Grid vs List)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // New Table State
  const [newTableNumber, setNewTableNumber] = useState('');
  const [newTableCapacity, setNewTableCapacity] = useState('2');

  // Stats calculation
  const currentFloorTables = tables.filter(t => t.floorId === selectedFloorId);
  const availableTables = currentFloorTables.filter(t => t.status === 'available').length;
  const occupiedTables = currentFloorTables.filter(t => t.status === 'occupied').length;
  const waitlistCount = waitlist.length;
  const estimatedWaitTime = waitlistCount * 15;

  const handleStatusChange = (status: TableStatus) => {
    if (selectedTable) {
      updateTableStatus(selectedTable.id, status);
      setSelectedTable(null);
    }
  };

  const handleAddTable = () => {
    const num = parseInt(newTableNumber, 10);
    const cap = parseInt(newTableCapacity, 10);
    
    if (isNaN(num) || isNaN(cap)) {
      Alert.alert('Invalid Input', 'Please enter valid numbers for Table Number and Capacity.');
      return;
    }
    
    // Check if table number already exists
    if (tables.some(t => t.number === num)) {
      Alert.alert('Duplicate', `Table ${num} already exists.`);
      return;
    }

    addTable(num, cap, selectedFloorId);
    setNewTableNumber('');
    setIsTableManagerOpen(false);
  };

  const handleAddFloor = () => {
    if (!newFloorName.trim()) {
      Alert.alert('Invalid Input', 'Please enter a valid floor name.');
      return;
    }
    
    addFloor(newFloorName.trim());
    setNewFloorName('');
    setIsFloorManagerOpen(false);
  };

  const handleDeleteTable = (table: Table) => {
    // Close the modal immediately so it doesn't block the alert
    setSelectedTable(null);
    
    // Use a small timeout to allow the modal to fully close before triggering the native alert
    setTimeout(() => {
      Alert.alert(
        'Delete Table',
        `Are you sure you want to delete Table ${table.number}?`,
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'Delete', 
            style: 'destructive',
            onPress: () => {
              deleteTable(table.id);
            }
          }
        ]
      );
    }, 100);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Top Header Row for Buttons */}
        <View style={styles.headerActions}>
           <Button 
            title="View Today's Performance" 
            variant="secondary" 
            onPress={() => setIsAnalyticsOpen(true)} 
            style={styles.performanceBtn}
          />
           <Button 
            title="Manage Tables" 
            variant="secondary" 
            onPress={() => setIsTableManagerOpen(true)} 
            style={styles.manageBtn}
          />
        </View>

        {/* Dashboard Stats */}
        <View style={styles.statsRow}>
          <StatCard title="Available" value={availableTables} tintColor={colors.status.available} />
          <StatCard title="Occupied" value={occupiedTables} tintColor={colors.status.occupied} />
          <StatCard title="Waitlist" value={waitlistCount} tintColor={colors.status.waitlist} />
          <StatCard title="Est. Wait" value={`${estimatedWaitTime}m`} tintColor={colors.status.estWait} />
        </View>

        {/* View Toggle and Section Header */}
        <View style={styles.sectionHeaderRow}>
          <Typography variant="h2">Floor Map</Typography>
          <View style={[styles.viewToggleGroup, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <TouchableOpacity 
              style={[
                styles.viewToggleBtn, 
                viewMode === 'grid' && [styles.viewToggleActiveBtn, { backgroundColor: colors.surfaceHighlight }]
              ]}
              onPress={() => setViewMode('grid')}
            >
              <Ionicons name="grid-outline" size={20} color={viewMode === 'grid' ? colors.secondary : colors.textMuted} />
            </TouchableOpacity>
            <TouchableOpacity 
              style={[
                styles.viewToggleBtn, 
                viewMode === 'list' && [styles.viewToggleActiveBtn, { backgroundColor: colors.surfaceHighlight }]
              ]}
              onPress={() => setViewMode('list')}
            >
              <Ionicons name="list-outline" size={20} color={viewMode === 'list' ? colors.secondary : colors.textMuted} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Floor Tabs */}
        <View style={styles.floorTabsContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.floorTabsScroll}>
            {floors.map(floor => (
              <TouchableOpacity
                key={floor.id}
                style={[
                  styles.floorTab,
                  { backgroundColor: colors.surface, borderColor: colors.border },
                  selectedFloorId === floor.id && [styles.floorTabActive, { borderColor: colors.primary, backgroundColor: colors.primary }]
                ]}
                onPress={() => setSelectedFloorId(floor.id)}
              >
                <Typography 
                  variant="body" 
                  color={selectedFloorId === floor.id ? 'primary' : 'muted'}
                  style={selectedFloorId === floor.id ? styles.floorTabTextActive : undefined}
                >
                  {floor.name}
                </Typography>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={[styles.addFloorTab, { borderColor: colors.primary }]}
              onPress={() => setIsFloorManagerOpen(true)}
            >
              <Typography variant="body" color="primary">+ New Floor</Typography>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {viewMode === 'grid' ? (
          <View style={styles.grid}>
            {currentFloorTables.map(table => (
              <View key={table.id} style={{ width: `${100 / numColumns}%` }}>
                <TableCard table={table} onPress={setSelectedTable} />
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.listContainer}>
            {currentFloorTables.map(table => (
              <Card key={table.id} style={styles.listRow}>
                <View style={styles.listRowInfo}>
                  <Typography variant="h3">Table {table.number}</Typography>
                  <Typography variant="caption" color="muted"> • Capacity: {table.capacity}</Typography>
                </View>
                <View style={styles.listRowActions}>
                  <View style={[styles.listBadge, { backgroundColor: colors.status[table.status] + '40' }]}>
                    <Typography variant="caption" color="text" style={{ color: colors.statusText[table.status] }}>
                      {table.status.toUpperCase()}
                    </Typography>
                  </View>
                  <TouchableOpacity style={[styles.listActionBtn, { borderColor: colors.secondary }]} onPress={() => setSelectedTable(table)}>
                    <Typography variant="caption" color="secondary">Update</Typography>
                  </TouchableOpacity>
                </View>
              </Card>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Analytics Modal */}
      <Modal
        visible={isAnalyticsOpen}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setIsAnalyticsOpen(false)}
      >
        <View style={[styles.fullModalContainer, { backgroundColor: colors.background }]}>
          <View style={[styles.fullModalHeader, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
            <Typography variant="h2">Today's Performance</Typography>
            <TouchableOpacity onPress={() => setIsAnalyticsOpen(false)} style={styles.closeBtn}>
              <Typography variant="h3" color="muted">✕</Typography>
            </TouchableOpacity>
          </View>
          <AnalyticsScreen />
        </View>
      </Modal>

      {/* Table Manager Modal */}
      <Modal
        visible={isTableManagerOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsTableManagerOpen(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setIsTableManagerOpen(false)}>
          <Pressable style={[styles.modalContent, { backgroundColor: colors.surface, borderColor: colors.border }]} onPress={(e) => e.stopPropagation()}>
            <View style={styles.modalHeader}>
              <Typography variant="h2">Add New Table</Typography>
            </View>
            
            <View style={styles.formRow}>
              <View style={styles.inputGroup}>
                <Typography variant="caption" color="muted" style={styles.label}>Table Number</Typography>
                <TextInput
                  style={[styles.input, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text }]}
                  placeholder="e.g. 15"
                  placeholderTextColor={colors.textMuted}
                  keyboardType="numeric"
                  value={newTableNumber}
                  onChangeText={setNewTableNumber}
                />
              </View>

              <View style={styles.inputGroup}>
                <Typography variant="caption" color="muted" style={styles.label}>Capacity</Typography>
                <TextInput
                  style={[styles.input, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text }]}
                  placeholder="e.g. 4"
                  placeholderTextColor={colors.textMuted}
                  keyboardType="numeric"
                  value={newTableCapacity}
                  onChangeText={setNewTableCapacity}
                />
              </View>
            </View>

            <Button title="Add Table" onPress={handleAddTable} style={styles.createBtn} />

            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={() => setIsTableManagerOpen(false)}
            >
              <Typography variant="body" color="muted">Cancel</Typography>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Floor Manager Modal */}
      <Modal
        visible={isFloorManagerOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsFloorManagerOpen(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setIsFloorManagerOpen(false)}>
          <Pressable style={[styles.modalContent, { backgroundColor: colors.surface, borderColor: colors.border }]} onPress={(e) => e.stopPropagation()}>
            <View style={styles.modalHeader}>
              <Typography variant="h2">Add New Floor</Typography>
            </View>
            
            <View style={styles.formRow}>
              <View style={styles.inputGroup}>
                <Typography variant="caption" color="muted" style={styles.label}>Floor Name</Typography>
                <TextInput
                  style={[styles.input, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text }]}
                  placeholder="e.g. Rooftop"
                  placeholderTextColor={colors.textMuted}
                  value={newFloorName}
                  onChangeText={setNewFloorName}
                />
              </View>
            </View>

            <Button title="Add Floor" onPress={handleAddFloor} style={styles.createBtn} />

            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={() => setIsFloorManagerOpen(false)}
            >
              <Typography variant="body" color="muted">Cancel</Typography>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Status Update Modal */}
      <Modal
        visible={!!selectedTable}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedTable(null)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setSelectedTable(null)}>
          <Pressable style={[styles.modalContent, { backgroundColor: colors.surface, borderColor: colors.border }]} onPress={(e) => e.stopPropagation()}>
            <View style={styles.modalHeaderCentered}>
              <Typography variant="h2">Update Table {selectedTable?.number}</Typography>
              <Typography variant="body" color="muted">Seats: {selectedTable?.capacity}</Typography>
            </View>
            
            <View style={styles.statusButtons}>
              <Button 
                title="Available" 
                style={[styles.statusBtn, { backgroundColor: colors.status.available }]}
                onPress={() => handleStatusChange('available')}
              />
              <Button 
                title="Occupied" 
                style={[styles.statusBtn, { backgroundColor: colors.status.occupied }]}
                onPress={() => handleStatusChange('occupied')}
              />
              <Button 
                title="Reserved" 
                style={[styles.statusBtn, { backgroundColor: colors.status.reserved }]}
                onPress={() => handleStatusChange('reserved')}
              />
              <Button 
                title="Cleaning" 
                style={[styles.statusBtn, { backgroundColor: colors.status.cleaning }]}
                onPress={() => handleStatusChange('cleaning')}
              />
            </View>

            {/* Separator */}
            <View style={[styles.separator, { backgroundColor: colors.border }]} />
            
            {/* Delete button (danger) */}
            <Button 
              title="Delete Table" 
              variant="danger"
              onPress={() => selectedTable ? handleDeleteTable(selectedTable) : null}
            />

            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={() => setSelectedTable(null)}
            >
              <Typography variant="body" color="muted">Cancel</Typography>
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
  scrollContent: {
    padding: spacing.md,
  },
  headerActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  performanceBtn: {
    flex: 1,
    paddingVertical: spacing.sm,
  },
  manageBtn: {
    paddingVertical: spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -spacing.sm,
    marginBottom: spacing.lg,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
    paddingHorizontal: spacing.sm,
  },
  viewToggleGroup: {
    flexDirection: 'row',
    borderRadius: 8,
    borderWidth: 1,
    overflow: 'hidden',
  },
  viewToggleBtn: {
    padding: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  viewToggleActiveBtn: {
    // Dynamic color handled in render
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -spacing.sm,
  },
  
  // List View
  listContainer: {
    gap: spacing.sm,
  },
  listRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
  },
  listRowInfo: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.sm,
  },
  listRowActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  listBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 12,
  },
  listActionBtn: {
    borderWidth: 1,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 4,
  },
  
  // Floor Tabs
  floorTabsContainer: {
    marginBottom: spacing.md,
  },
  floorTabsScroll: {
    paddingRight: spacing.lg,
    alignItems: 'center',
  },
  floorTab: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
    borderRadius: 20,
    borderWidth: 1,
  },
  floorTabActive: {
    // Dynamic styles applied in render
  },
  floorTabTextActive: {
    fontWeight: 'bold',
  },
  addFloorTab: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    borderWidth: 1,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Modal Overlays
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  modalContent: {
    borderRadius: 16,
    padding: spacing.xl,
    width: '100%',
    maxWidth: 400,
    borderWidth: 1,
  },
  modalHeader: {
    marginBottom: spacing.xl,
  },
  modalHeaderCentered: {
    marginBottom: spacing.xl,
    alignItems: 'center',
  },
  
  // Status Modal
  statusButtons: {
    gap: spacing.md,
  },
  statusBtn: {
    paddingVertical: spacing.lg,
  },
  separator: {
    height: 1,
    marginVertical: spacing.xl,
  },
  
  // Table Manager Modal
  formRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  inputGroup: {
    flex: 1,
  },
  label: {
    marginBottom: spacing.xs,
  },
  input: {
    borderWidth: 1,
    padding: spacing.md,
    borderRadius: 8,
  },
  createBtn: {
    marginTop: spacing.sm,
  },
  cancelButton: {
    marginTop: spacing.xl,
    alignItems: 'center',
    padding: spacing.md,
  },

  // Full Screen Modal (Analytics)
  fullModalContainer: {
    flex: 1,
  },
  fullModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.xl,
    borderBottomWidth: 1,
  },
  closeBtn: {
    padding: spacing.sm,
  }
});
