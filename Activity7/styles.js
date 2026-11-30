
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6FB',
    paddingTop: 55,
    paddingHorizontal: 20,
  },

  header: {
    marginBottom: 25,
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#28324A',
  },

  headerSubtitle: {
    fontSize: 14,
    color: '#858DA3',
    marginTop: 5,
  },

  addButton: {
    backgroundColor: '#6379D5',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#28324A',
    marginBottom: 12,
  },

  noteCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 14,
    elevation: 2,
  },

  noteContent: {
    marginBottom: 15,
  },

  noteTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#28324A',
    marginBottom: 7,
  },

  noteDescription: {
    fontSize: 14,
    color: '#626B80',
    lineHeight: 21,
  },

  noteDate: {
    fontSize: 11,
    color: '#A0A6B5',
    marginTop: 10,
  },

  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },

  editButton: {
    backgroundColor: '#E8ECFF',
    paddingVertical: 9,
    paddingHorizontal: 18,
    borderRadius: 8,
  },

  deleteButton: {
    backgroundColor: '#FFE8E8',
    paddingVertical: 9,
    paddingHorizontal: 18,
    borderRadius: 8,
  },

  buttonText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#46578F',
  },

  emptyContainer: {
    alignItems: 'center',
    marginTop: 65,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#626B80',
  },

  emptyText: {
    fontSize: 13,
    color: '#A0A6B5',
    marginTop: 7,
    textAlign: 'center',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    padding: 20,
  },

  modalContainer: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 18,
  },

  modalTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#28324A',
    marginBottom: 20,
  },

  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#46516A',
    marginBottom: 7,
  },

  textInput: {
    backgroundColor: '#F4F6FB',
    borderRadius: 10,
    padding: 13,
    fontSize: 14,
    marginBottom: 16,
    color: '#28324A',
    borderWidth: 1,
    borderColor: '#E2E6F0',
  },

  descriptionInput: {
    height: 110,
    textAlignVertical: 'top',
  },

  modalButtons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 5,
  },

  saveButton: {
    flex: 1,
    backgroundColor: '#6379D5',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },

  cancelButton: {
    flex: 1,
    backgroundColor: '#E9ECF3',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },

  modalButtonText: {
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  cancelButtonText: {
    fontWeight: 'bold',
    color: '#626B80',
  },
});

export default styles;
