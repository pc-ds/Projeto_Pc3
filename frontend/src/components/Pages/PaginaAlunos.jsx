import { useEffect, useState } from 'react';
import {
  Button,
  Card,
  Empty,
  Form,
  Input,
  InputNumber,
  Modal,
  Popconfirm,
  Select,
  Space,
  Table,
  Tag,
  Typography,
  message,
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import {
  atualizarAluno,
  criarAluno,
  listarAlunos,
  removerAluno,
} from '../../servicos/alunoServico.js';
import { listarTreinosDoAluno, removerTreino } from '../../servicos/treinoServico.js';
import { mascararCpf, somenteDigitos } from '../../utils/cpf.js';

const PLANOS = ['Mensal', 'Trimestral', 'Semestral', 'Anual'];
const FORM_VAZIO = { cpf: '', nome: '', idade: null, objetivo: '', plano: 'Mensal' };
const { Title, Text } = Typography;

export default function PaginaAlunos() {
  const [alunos, setAlunos] = useState([]);
  const [modalFormulario, setModalFormulario] = useState(false);
  const [alunoEditando, setAlunoEditando] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [form] = Form.useForm();

  const [modalTreinos, setModalTreinos] = useState(false);
  const [alunoSelecionado, setAlunoSelecionado] = useState(null);
  const [treinos, setTreinos] = useState([]);
  const [carregandoTreinos, setCarregandoTreinos] = useState(false);

  async function carregarAlunos() {
    setCarregando(true);
    try {
      setAlunos(await listarAlunos());
    } catch (erro) {
      message.error(erro.message || 'Não foi possível carregar os alunos.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarAlunos();
  }, []);

  function abrirCadastro(aluno = null) {
    setAlunoEditando(aluno);
    form.setFieldsValue(aluno ? {
      cpf: mascararCpf(aluno.cpf),
      nome: aluno.nome,
      idade: aluno.idade,
      objetivo: aluno.objetivo,
      plano: aluno.plano,
    } : FORM_VAZIO);
    setModalFormulario(true);
  }

  function fecharCadastro() {
    setModalFormulario(false);
    setAlunoEditando(null);
    form.resetFields();
  }

  async function salvarAluno(valores) {
    try {
      const dados = { ...valores, cpf: somenteDigitos(valores.cpf) };
      if (alunoEditando) {
        await atualizarAluno(alunoEditando.cpf, dados);
        message.success('Aluno atualizado com sucesso.');
      } else {
        await criarAluno(dados);
        message.success('Aluno cadastrado com sucesso.');
      }
      fecharCadastro();
      await carregarAlunos();
    } catch (erro) {
      message.error(erro.message || 'Não foi possível salvar o aluno.');
    }
  }

  async function excluirAluno(aluno) {
    try {
      await removerAluno(aluno.cpf);
      message.success('Aluno excluído. Os treinos vinculados a ele também foram removidos.');
      await carregarAlunos();
      if (alunoSelecionado?.cpf === aluno.cpf) {
        setModalTreinos(false);
        setAlunoSelecionado(null);
      }
    } catch (erro) {
      message.error(erro.message || 'Não foi possível excluir o aluno.');
    }
  }

  async function abrirTreinos(aluno) {
    setAlunoSelecionado(aluno);
    setModalTreinos(true);
    setCarregandoTreinos(true);
    try {
      setTreinos(await listarTreinosDoAluno(aluno.cpf));
    } catch (erro) {
      setTreinos([]);
      message.error(erro.message || 'Não foi possível carregar os treinos.');
    } finally {
      setCarregandoTreinos(false);
    }
  }

  async function excluirTreino(treino) {
    try {
      await removerTreino(treino.id);
      message.success('Treino removido.');
      setTreinos(await listarTreinosDoAluno(alunoSelecionado.cpf));
      await carregarAlunos();
    } catch (erro) {
      message.error(erro.message || 'Não foi possível remover o treino.');
    }
  }

  const colunasTreinos = [
    { title: 'Nº', dataIndex: 'numero', key: 'numero', width: 70, render: (v) => v ?? '—' },
    { title: 'Professor', dataIndex: 'nomeProfessor', key: 'nomeProfessor' },
    {
      title: 'Exercícios', dataIndex: 'exercicios', key: 'exercicios',
      render: (lista = []) => <Space wrap>{lista.map((item, i) => <Tag key={`${item}-${i}`}>{item}</Tag>)}</Space>,
    },
    { title: 'Frequência', dataIndex: 'frequencia', key: 'frequencia', render: (v) => `${v}x por semana`, width: 150 },
    {
      title: 'Ações', key: 'acoes', width: 100,
      render: (_, treino) => (
        <Popconfirm title="Remover este treino?" description="Essa ação não poderá ser desfeita." onConfirm={() => excluirTreino(treino)} okText="Remover" cancelText="Cancelar">
          <Button danger type="text" icon={<DeleteOutlined />} aria-label="Remover treino" />
        </Popconfirm>
      ),
    },
  ];

  const colunas = [
    { title: 'Nome', dataIndex: 'nome', key: 'nome', sorter: (a, b) => a.nome.localeCompare(b.nome) },
    { title: 'CPF', dataIndex: 'cpf', key: 'cpf', render: mascararCpf },
    { title: 'Idade', dataIndex: 'idade', key: 'idade', width: 90 },
    { title: 'Objetivo', dataIndex: 'objetivo', key: 'objetivo' },
    { title: 'Plano', dataIndex: 'plano', key: 'plano', render: (plano) => <Tag color="blue">{plano}</Tag> },
    {
      title: 'Treinos', key: 'treinos', width: 110,
      render: (_, aluno) => <Button icon={<EyeOutlined />} onClick={() => abrirTreinos(aluno)}>{aluno.treinos?.length ?? 0}</Button>,
    },
    {
      title: 'Ações', key: 'acoes', width: 150,
      render: (_, aluno) => (
        <Space>
          <Button type="text" icon={<EditOutlined />} onClick={() => abrirCadastro(aluno)}>Editar</Button>
          <Popconfirm title={`Excluir ${aluno.nome}?`} description="Os treinos desse aluno também serão excluídos." onConfirm={() => excluirAluno(aluno)} okText="Excluir" cancelText="Cancelar">
            <Button danger type="text" icon={<DeleteOutlined />}>Excluir</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <section className="pagina-crud">
      <div className="cabecalho-pagina">
        <div>
          <Title level={2}>Alunos</Title>
          <Text type="secondary">Cadastro, edição e acompanhamento dos treinos dos alunos.</Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => abrirCadastro()}>Novo aluno</Button>
      </div>

      <Card>
        <Table rowKey="cpf" columns={colunas} dataSource={alunos} loading={carregando} pagination={{ pageSize: 8, showSizeChanger: true }} locale={{ emptyText: <Empty description="Nenhum aluno cadastrado" /> }} scroll={{ x: 850 }} />
      </Card>

      <Modal title={alunoEditando ? 'Editar aluno' : 'Cadastrar aluno'} open={modalFormulario} onCancel={fecharCadastro} onOk={() => form.submit()} okText="Salvar" cancelText="Cancelar" destroyOnHidden>
        <Form form={form} layout="vertical" initialValues={FORM_VAZIO} onFinish={salvarAluno}>
          <Form.Item label="CPF" name="cpf" rules={[{ required: true, message: 'Informe o CPF.' }, { validator: (_, v) => !v || somenteDigitos(v).length === 11 ? Promise.resolve() : Promise.reject(new Error('O CPF deve ter 11 dígitos.')) }]}>
            <Input placeholder="000.000.000-00" maxLength={14} disabled={Boolean(alunoEditando)} onChange={(e) => form.setFieldValue('cpf', mascararCpf(somenteDigitos(e.target.value).slice(0, 11)))} />
          </Form.Item>
          <Form.Item label="Nome" name="nome" rules={[{ required: true, whitespace: true, message: 'Informe o nome.' }]}><Input maxLength={100} /></Form.Item>
          <Form.Item label="Idade" name="idade" rules={[{ required: true, message: 'Informe a idade.' }, { type: 'number', min: 1, max: 120, message: 'A idade deve estar entre 1 e 120.' }]}><InputNumber min={1} max={120} style={{ width: '100%' }} /></Form.Item>
          <Form.Item label="Objetivo" name="objetivo" rules={[{ required: true, whitespace: true, message: 'Informe o objetivo.' }]}><Input placeholder="Ex.: condicionamento físico" maxLength={120} /></Form.Item>
          <Form.Item label="Plano" name="plano" rules={[{ required: true, message: 'Escolha um plano.' }]}><Select options={PLANOS.map((plano) => ({ value: plano, label: plano }))} /></Form.Item>
        </Form>
      </Modal>

      <Modal title={`Treinos de ${alunoSelecionado?.nome ?? 'aluno'}`} open={modalTreinos} onCancel={() => setModalTreinos(false)} footer={<Button onClick={() => setModalTreinos(false)}>Fechar</Button>} width={900} destroyOnHidden>
        <Table rowKey="id" columns={colunasTreinos} dataSource={treinos} loading={carregandoTreinos} pagination={false} locale={{ emptyText: <Empty description="Este aluno ainda não possui treinos." /> }} scroll={{ x: 700 }} />
      </Modal>
    </section>
  );
}
