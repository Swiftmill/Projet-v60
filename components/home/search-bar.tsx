'use client';

import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

export function SearchBar() {
  const router = useRouter();
  const [value, setValue] = useState('');

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const query = value.trim();
    if (query.length) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <form onSubmit={onSubmit} className="flex w-full gap-3">
      <Input
        placeholder="Rechercher un film ou une série"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className="bg-muted/50"
        aria-label="Rechercher"
      />
      <Button type="submit" variant="secondary">
        <Search className="h-4 w-4" />
      </Button>
    </form>
  );
}
