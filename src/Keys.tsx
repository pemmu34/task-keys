import { useState } from 'react';
import { IItem } from './index';

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const [items, setItems] = useState<IItem[]>(props.initialData);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [draft, setDraft] = useState('');

    const sortedItems = [...items].sort((a, b) =>
        props.sorting === 'ASC' ? a.id - b.id : b.id - a.id,
    );

    const startEditing = (item: IItem) => {
        setEditingId(item.id);
        setDraft(item.name);
    };

    const saveEditing = () => {
        if (editingId === null) {
            return;
        }
        setItems((current) =>
            current.map((item) =>
                item.id === editingId ? { ...item, name: draft } : item,
            ),
        );
        setEditingId(null);
        setDraft('');
    };

    const cancelEditing = () => {
        setEditingId(null);
        setDraft('');
    };

    return (
        <ul>
            {sortedItems.map((item) => (
                <li key={item.id}>
                    {item.id === editingId ? (
                        <input
                            autoFocus
                            value={draft}
                            onChange={(event) => setDraft(event.target.value)}
                            onKeyDown={(event) => {
                                if (event.key === 'Enter') {
                                    saveEditing();
                                } else if (event.key === 'Escape') {
                                    cancelEditing();
                                }
                            }}
                        />
                    ) : (
                        <span onClick={() => startEditing(item)}>
                            {item.name}
                        </span>
                    )}
                </li>
            ))}
        </ul>
    );
}
